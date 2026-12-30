"""Prüft den Code der Integration selbst: Ballast und typische Fehler, ohne zusätzliche Werkzeuge."""

import ast
import json
from pathlib import Path
import re

ROOT = Path(__file__).parent.parent
SOURCES = {p.name: p.read_text("utf-8") for p in sorted((ROOT / "custom_components/ambiframe").glob("*.py"))}
TREES = {name: ast.parse(text) for name, text in SOURCES.items()}
EVERYWHERE = "\n".join([*SOURCES.values(), *(p.read_text("utf-8") for p in (ROOT / "tests").glob("*.py"))])
# Ruft Home Assistant auf oder liest es – im eigenen Code steht der Name nur einmal
FOR_HA = {
    "CONFIG_SCHEMA", "VERSION", "SCAN_INTERVAL", "AmbiframeConfigFlow", "_unrecorded_attributes", "current_option", "stream_source",
    "async_camera_image", "async_get_options_flow", "async_select_option", "async_setup_entry", "async_unload_entry", "async_remove_entry",
}
BLOCKING = {"open", "time.sleep", "requests.get", "urllib.request.urlopen"}
FUNCTIONS = (ast.FunctionDef, ast.AsyncFunctionDef)


def _walk(*kinds: type) -> list[tuple[str, ast.AST]]:
    return [(name, node) for name, tree in TREES.items() for node in ast.walk(tree) if isinstance(node, kinds)]


def test_no_unused_imports() -> None:
    unused = []
    for name, node in _walk(ast.Import, ast.ImportFrom):
        if getattr(node, "module", None) == "__future__":
            continue
        for alias in node.names:
            local = (alias.asname or alias.name).split(".")[0]
            # einmal steht der Name im Import selbst
            if len(re.findall(rf"\b{local}\b", SOURCES[name])) < 2:
                unused.append(f"{name}:{node.lineno} {local}")
    assert unused == []


def test_everything_defined_is_used() -> None:
    unused = []
    for name, tree in TREES.items():
        scopes = [tree.body, *(node.body for node in tree.body if isinstance(node, ast.ClassDef))]
        for node in (n for body in scopes for n in body):
            targets = [node.name] if isinstance(node, (*FUNCTIONS, ast.ClassDef)) else [t.id for t in getattr(node, "targets", []) if isinstance(t, ast.Name)]
            for target in targets:
                if target.startswith(("__", "_attr_", "async_step_")) or target in FOR_HA:
                    continue
                if len(re.findall(rf"\b{target}\b", EVERYWHERE)) < 2:
                    unused.append(f"{name}:{node.lineno} {target}")
    assert unused == []


def test_common_mistakes() -> None:
    found = [f"{name}:{node.lineno} except ohne Fehlerart" for name, node in _walk(ast.ExceptHandler) if node.type is None]
    for name, node in _walk(*FUNCTIONS):
        if any(isinstance(d, (ast.List, ast.Dict, ast.Set)) for d in [*node.args.defaults, *node.args.kw_defaults]):
            found.append(f"{name}:{node.lineno} {node.name}: veränderlicher Vorgabewert")
    for name, node in _walk(ast.AsyncFunctionDef):
        # eigene kleine Funktionen darin laufen im Executor
        todo = list(node.body)
        while todo:
            inner = todo.pop()
            if isinstance(inner, (*FUNCTIONS, ast.Lambda)):
                continue
            if isinstance(inner, ast.Call) and ast.unparse(inner.func) in BLOCKING:
                found.append(f"{name}:{inner.lineno} {ast.unparse(inner.func)} hält Home Assistant an")
            todo.extend(ast.iter_child_nodes(inner))
    assert found == []


def test_service_errors_exist_in_every_language() -> None:
    used = {m for text in SOURCES.values() for m in re.findall(r'\bfail\(\s*"(\w+)"', text)}
    files = sorted((ROOT / "custom_components/ambiframe/translations").glob("*.json"))
    texts = {p.stem: {k: v["message"] for k, v in json.loads(p.read_text("utf-8"))["exceptions"].items()} for p in files}
    assert used and all(set(t) == used for t in texts.values())
    for key in used:
        assert len({frozenset(re.findall(r"\{(\w+)\}", t[key])) for t in texts.values()}) == 1, key


def test_log_is_english() -> None:
    # Wie überall in Home Assistant: so lassen sich Meldungen suchen, und Fehlerberichte versteht jeder
    german = [
        f"{name}:{node.lineno}"
        for name, node in _walk(ast.Call)
        if ast.unparse(node.func).startswith("_LOGGER.") and re.search(r"[äöüßÄÖÜ„]|\b(nicht|kein|keine|für|und|auf|bei)\b", " ".join(c.value for c in ast.walk(node) if isinstance(c, ast.Constant) and isinstance(c.value, str)))
    ]
    assert german == []
