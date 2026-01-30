# train.py
import argparse
import json
import time

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=str, required=True)
    args = parser.parse_args()

    print(f"[TRAIN] Loading config from {args.config}", flush=True)
    with open(args.config, "r", encoding="utf-8") as f:
        cfg = json.load(f)

    print("[TRAIN] Starting dummy training loop...", flush=True)
    for step in range(1, 11):
        time.sleep(1)
        print(f"[TRAIN] step={step} loss={1.0/step:.4f}", flush=True)

    print("[TRAIN] Training complete.", flush=True)

if __name__ == "__main__":
    main()
