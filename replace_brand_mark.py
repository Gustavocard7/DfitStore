from pathlib import Path
import re

path = Path('/home/ubuntu/dfit-store/client/src/pages/Home.tsx')
text = path.read_text()
replacement = '''function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <div className={`brand-mark ${small ? "brand-mark--small" : ""}`}>
      <img src="/manus-storage/drive-14_fdaab0b6" alt="D’Fit Store" />
      <span className="sr-only">D’Fit Store</span>
    </div>
  );
}

'''
pattern = r'function BrandMark\(\{ small = false \}: \{ small\?: boolean \}\) \{.*?\n\}\n\n'
updated, count = re.subn(pattern, replacement, text, count=1, flags=re.S)
if count != 1:
    raise SystemExit(f'BrandMark não localizado: {count}')
path.write_text(updated)
