from screenmind.config import settings
from screenmind.llm_engine import ensure_model_file


def main() -> None:
    print(f"downloading LLM: {settings.llm_repo}/{settings.llm_file}")
    p1 = ensure_model_file(settings.llm_repo, settings.llm_file)
    print(f"  → {p1}")
    if settings.vlm_enabled and settings.vlm_file:
        print(f"downloading VLM: {settings.vlm_repo}/{settings.vlm_file}")
        p2 = ensure_model_file(settings.vlm_repo, settings.vlm_file)
        print(f"  → {p2}")
    print("done.")


if __name__ == "__main__":
    main()
