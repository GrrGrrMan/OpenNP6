import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCAN_DIRS = [ROOT / "assets", ROOT / "index.html", ROOT / "tool.html"]
RESOURCE_PATTERN = re.compile(r"""['"(](?:\.\./)*((?:resources)/[^'"\)\s]+)['")]""")


def collect_source_files():
    files = []
    for item in SCAN_DIRS:
        if item.is_file():
            files.append(item)
        elif item.is_dir():
            for ext in ("*.js", "*.css", "*.html"):
                files.extend(item.rglob(ext))
    return sorted(files)


def main():
    missing = []
    checked = 0

    for src in collect_source_files():
        text = src.read_text(encoding="utf-8", errors="replace")
        for match in RESOURCE_PATTERN.finditer(text):
            rel_asset = match.group(1)
            checked += 1
            if not (ROOT / rel_asset).exists():
                missing.append((src.relative_to(ROOT).as_posix(), rel_asset))

    print(f"Checked {checked} resource references across {len(collect_source_files())} files.")
    if missing:
        print(f"FAILED: {len(missing)} missing resource path(s):")
        for file_path, asset_path in missing:
            print(f"  - {file_path}: {asset_path}")
        sys.exit(1)

    print("OK: All referenced resource files exist on disk.")


if __name__ == "__main__":
    main()