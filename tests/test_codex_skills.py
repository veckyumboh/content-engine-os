"""Offline CLI smoke tests. Run with a working Python 3 interpreter."""
import hashlib
import json
import re
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / '.agents' / 'skills'


class CodexSkillsTests(unittest.TestCase):
    def test_skill_entrypoints_and_links(self):
        for name in ('ig-reel', 'ig-caption', 'ig-human', 'ig-viral'):
            folder = SKILLS / name
            text = (folder / 'SKILL.md').read_text(encoding='utf-8')
            front = re.match(r'\A---\nname: ([a-z0-9-]+)\ndescription: >-\n((?:  .+\n)+)---\n', text)
            self.assertIsNotNone(front, name)
            self.assertEqual(front[1], name)
            self.assertLess(len(front[2]), 1024)
            self.assertNotIn('.claude', text)
            for link in re.findall(r'\]\(([^)]+)\)', text):
                self.assertTrue((folder / link).is_file(), link)
            for helper in re.findall(r'py -3 -X utf8 (\S+\.py)', text):
                self.assertTrue((ROOT / helper).is_file(), helper)

    def cli(self, skill, script, *args, text=None, codes=(0,)):
        result = subprocess.run(
            [sys.executable, '-X', 'utf8', str(SKILLS / skill / script), *args],
            input=text, encoding='utf-8', capture_output=True, cwd=ROOT,
            timeout=15,
        )
        self.assertIn(result.returncode, codes, result.stderr + result.stdout)
        return result

    def test_resources_and_original_helpers(self):
        for folder in SKILLS.iterdir():
            for path in folder.iterdir():
                if path.suffix in ('.py', '.json'):
                    source = ROOT / 'skills' / folder.name / path.name
                    self.assertEqual(hashlib.sha256(path.read_bytes()).digest(),
                                     hashlib.sha256(source.read_bytes()).digest())
                if path.suffix == '.json':
                    json.loads(path.read_text(encoding='utf-8'))
                if path.suffix == '.py':
                    compile(path.read_text(encoding='utf-8'), str(path), 'exec')

    def test_all_cli_help(self):
        for folder in SKILLS.iterdir():
            for script in folder.glob('*.py'):
                self.cli(folder.name, script.name, '--help')

    def test_hooks_good_bad_and_empty(self):
        rows = json.loads(self.cli('ig-reel', 'hookscore.py', '-', '--json',
            text='I lost $18,000 on one missing contract.\nHey guys, today I wanted to talk about content strategy\n').stdout)
        self.assertGreater(rows[0]['score'], rows[1]['score'])
        self.assertTrue(rows[1]['flags'])
        self.cli('ig-reel', 'hookscore.py', '-', text='', codes=(2,))
        report = self.cli('ig-reel', 'hookscore.py', '--hook',
                          'Hey guys, welcome to my video', codes=(1,))
        self.assertIn('DEALBREAKER', report.stdout)

    def test_beats_duration_and_empty(self):
        row = json.loads(self.cli('ig-reel', 'beats.py', '-', '--json',
            '--wpm', '120', '--target', '10',
            text='I lost 20 dollars.\nSave those 20 dollars.').stdout)
        self.assertEqual(row['total_words'], 8)
        self.assertEqual(row['total_seconds'], 4)
        self.assertEqual(row['beats'][1]['start'], 2)
        self.cli('ig-reel', 'beats.py', '-', text='', codes=(2,))

    def test_caption_limits_and_keywords(self):
        row = json.loads(self.cli('ig-caption', 'caption.py', '-', '--json',
            '--keywords', 'kopi lokal', '--truncate', '20',
            text='Coba 3 kopi lokal hari ini.\nComment KOPI\n#kopi', codes=(1,)).stdout)
        self.assertEqual(len(row['visible']), 20)
        self.assertTrue(row['truncated'])
        self.assertEqual(row['hashtags'], ['#kopi'])
        search = next(c for c in row['checks'] if c['check'] == 'SEARCH TERMS')
        self.assertEqual(search['status'], 'PASS')
        row = json.loads(self.cli('ig-caption', 'caption.py', '-', '--json',
            text='x' * 2201 + '\n#a #b #c #d #e #f', codes=(1,)).stdout)
        self.assertEqual(row['verdict'], 'FIX')
        self.assertEqual(next(c for c in row['checks'] if c['check'] == 'HASHTAGS')['status'], 'FAIL')

    def test_humanize_file_report_and_comparison(self):
        with tempfile.TemporaryDirectory() as directory:
            before = Path(directory) / 'before.txt'
            after = Path(directory) / 'after.txt'
            raw = 'We leverage\u200b tools\u2014today. Visit https://example.com/leverage.\n'
            before.write_text(raw, encoding='utf-8')
            result = self.cli('ig-human', 'humanize.py', str(before), '-o', str(after), '--report')
            clean = after.read_text(encoding='utf-8')
            self.assertEqual(before.read_text(encoding='utf-8'), raw)
            self.assertNotIn('\u200b', clean)
            self.assertNotIn('\u2014', clean)
            self.assertIn('https://example.com/leverage', clean)
            self.assertIn('HUMANIZE REPORT', result.stderr)
            rows = json.loads(self.cli('ig-human', 'detect.py', str(before), str(after), '--json').stdout)
            self.assertEqual(len(rows), 2)
            self.assertGreater(rows[1]['checks']['FINGERPRINT']['score'], rows[0]['checks']['FINGERPRINT']['score'])
            report = self.cli('ig-human', 'detect.py', str(after), codes=(1,))
            self.assertIn('too short to judge', report.stdout)

    def test_viral_swipe_ranking_and_output(self):
        tsv = (
            'account\tfollowers\tmedian\tviews\thook\n'
            '@a\t10000\t2000\t80000\tnobody tells you your first 30 reels are supposed to flop\n'
            '@b\t50000\t25000\t20000\tHey guys today I wanted to share my morning routine\n'
        )
        with tempfile.TemporaryDirectory() as directory:
            out_md = Path(directory) / 'swipe.md'
            data = json.loads(self.cli('ig-viral', 'swipe.py', '-', '--json',
                '--out', str(out_md), text=tsv).stdout)
            self.assertEqual(data['n'], 2)
            self.assertEqual(data['baseline'], 'account median')
            self.assertEqual(data['reels'][0]['account'], '@a')
            self.assertEqual(data['reels'][0]['outlier'], 40.0)
            self.assertIsNotNone(data['reels'][0]['formula_id'])
            self.assertIsNotNone(data['reels'][0]['hook_score'])
            self.assertTrue(out_md.is_file())
            self.assertIn('# Swipe file', out_md.read_text(encoding='utf-8'))
            self.cli('ig-viral', 'swipe.py', '-', text='', codes=(2,))


if __name__ == '__main__':
    unittest.main()
