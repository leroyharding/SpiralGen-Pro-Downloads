# SpiralGen Pro downloads

Official packaged Windows downloads for SpiralGen Pro.

[Download v2.4.2](https://github.com/leroyharding/SpiralGen-Pro-Downloads/releases/tag/v2.4.2)

Choose the Windows setup EXE or the portable ZIP from the release assets. Extract the whole portable ZIP before running it. SHA-256 files are included to verify your downloads.

Windows 10/11, 64-bit. Current packages are unsigned tester evaluation builds; updates are manual.

The application source is maintained separately. This repository contains release downloads and documentation. GitHub's automatically generated source archives are not app installers.

## Download records

[Download statistics](https://spiralgen-pro-studio.leroy007.chatgpt.site/download-statistics.html) shows current GitHub package counters and dated history, with CSV export. The website retains its existing access settings.

[Saved records](stats/downloads.json) contain one snapshot per UTC date. The [Record app downloads workflow](https://github.com/leroyharding/SpiralGen-Pro-Downloads/actions/workflows/download-records.yml) runs daily at 07:41 UTC and can be run manually. GitHub may delay scheduled jobs. It records totals across published releases, including tester releases; checksum files, source archives, and draft releases are excluded.

These are aggregate download counts, including repeat and test downloads. They do not identify people or measure installations. History starts on 30 November 2026. Re-running on the same date updates that day's snapshot; earlier dates remain in the file and Git history. Asset IDs are retained so replaced or removed packages can be investigated if counters decrease.

To record manually from a checkout, run `node scripts/record-downloads.mjs`. To test the counting rules, run `node --test tests/download-counts.test.mjs`.
