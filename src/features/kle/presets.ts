// AUTO-GENERATED — do not edit by hand.
// Source: https://github.com/ijprest/keyboard-layout-editor (MIT)
// Fetched and bundled into a single static import to avoid runtime network deps.

/** A single bundled KLE preset or sample. */
export interface KlePreset {
  readonly name:  string
  readonly group: 'Standard Layouts' | 'Complex Samples'
  /** Raw KLE JSON — pass directly to parseKle() */
  readonly data:  unknown
}

export const KLE_PRESETS: readonly KlePreset[] = [
  {
    "name": "Blank Layout",
    "group": "Standard Layouts",
    "data": []
  },
  {
    "name": "ANSI 104",
    "group": "Standard Layouts",
    "data": [
      [
        "Esc",
        {
          "x": 1
        },
        "F1",
        "F2",
        "F3",
        "F4",
        {
          "x": 0.5
        },
        "F5",
        "F6",
        "F7",
        "F8",
        {
          "x": 0.5
        },
        "F9",
        "F10",
        "F11",
        "F12",
        {
          "x": 0.25
        },
        "PrtSc",
        "Scroll Lock",
        "Pause\nBreak"
      ],
      [
        {
          "y": 0.5
        },
        "~\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "w": 2
        },
        "Backspace",
        {
          "x": 0.25
        },
        "Insert",
        "Home",
        "PgUp",
        {
          "x": 0.25
        },
        "Num Lock",
        "/",
        "*",
        "-"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "w": 1.5
        },
        "|\n\\",
        {
          "x": 0.25
        },
        "Delete",
        "End",
        "PgDn",
        {
          "x": 0.25
        },
        "7\nHome",
        "8\n↑",
        "9\nPgUp",
        {
          "h": 2
        },
        "+"
      ],
      [
        {
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "\"\n'",
        {
          "w": 2.25
        },
        "Enter",
        {
          "x": 3.5
        },
        "4\n←",
        "5",
        "6\n→"
      ],
      [
        {
          "w": 2.25
        },
        "Shift",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "w": 2.75
        },
        "Shift",
        {
          "x": 1.25
        },
        "↑",
        {
          "x": 1.25
        },
        "1\nEnd",
        "2\n↓",
        "3\nPgDn",
        {
          "h": 2
        },
        "Enter"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 6.25
        },
        "",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Menu",
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "x": 0.25
        },
        "←",
        "↓",
        "→",
        {
          "x": 0.25,
          "w": 2
        },
        "0\nIns",
        ".\nDel"
      ]
    ]
  },
  {
    "name": "ANSI 104 (big-ass enter)",
    "group": "Standard Layouts",
    "data": [
      [
        "Esc",
        {
          "x": 1
        },
        "F1",
        "F2",
        "F3",
        "F4",
        {
          "x": 0.5
        },
        "F5",
        "F6",
        "F7",
        "F8",
        {
          "x": 0.5
        },
        "F9",
        "F10",
        "F11",
        "F12",
        {
          "x": 0.25
        },
        "PrtSc",
        "Scroll Lock",
        "Pause\nBreak"
      ],
      [
        {
          "y": 0.5
        },
        "~\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        "|\n\\",
        "Back Space",
        {
          "x": 0.25
        },
        "Insert",
        "Home",
        "PgUp",
        {
          "x": 0.25
        },
        "Num Lock",
        "/",
        "*",
        "-"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "w": 1.5,
          "h": 2,
          "w2": 2.25,
          "h2": 1,
          "x2": -0.75,
          "y2": 1
        },
        "Enter",
        {
          "x": 0.25
        },
        "Delete",
        "End",
        "PgDn",
        {
          "x": 0.25
        },
        "7\nHome",
        "8\n↑",
        "9\nPgUp",
        {
          "h": 2
        },
        "+"
      ],
      [
        {
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "\"\n'",
        {
          "x": 5.75
        },
        "4\n←",
        "5",
        "6\n→"
      ],
      [
        {
          "w": 2.25
        },
        "Shift",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "w": 2.75
        },
        "Shift",
        {
          "x": 1.25
        },
        "↑",
        {
          "x": 1.25
        },
        "1\nEnd",
        "2\n↓",
        "3\nPgDn",
        {
          "h": 2
        },
        "Enter"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 6.25
        },
        "",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Menu",
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "x": 0.25
        },
        "←",
        "↓",
        "→",
        {
          "x": 0.25,
          "w": 2
        },
        "0\nIns",
        ".\nDel"
      ]
    ]
  },
  {
    "name": "ISO 105",
    "group": "Standard Layouts",
    "data": [
      [
        "Esc",
        {
          "x": 1
        },
        "F1",
        "F2",
        "F3",
        "F4",
        {
          "x": 0.5
        },
        "F5",
        "F6",
        "F7",
        "F8",
        {
          "x": 0.5
        },
        "F9",
        "F10",
        "F11",
        "F12",
        {
          "x": 0.25
        },
        "PrtSc",
        "Scroll Lock",
        "Pause\nBreak"
      ],
      [
        {
          "y": 0.5
        },
        "¬\n`",
        "!\n1",
        "\"\n2",
        "£\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "w": 2
        },
        "Backspace",
        {
          "x": 0.25
        },
        "Insert",
        "Home",
        "PgUp",
        {
          "x": 0.25
        },
        "Num Lock",
        "/",
        "*",
        "-"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "w": 1.25,
          "w2": 1.5,
          "h": 2,
          "h2": 1,
          "x": 0.25,
          "x2": -0.25
        },
        "Enter",
        {
          "x": 0.25
        },
        "Delete",
        "End",
        "PgDn",
        {
          "x": 0.25
        },
        "7\nHome",
        "8\n↑",
        "9\nPgUp",
        {
          "h": 2
        },
        "+"
      ],
      [
        {
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "@\n'",
        "~\n#",
        {
          "x": 4.75
        },
        "4\n←",
        "5",
        "6\n→"
      ],
      [
        {
          "w": 1.25
        },
        "Shift",
        "|\n\\",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "w": 2.75
        },
        "Shift",
        {
          "x": 1.25
        },
        "↑",
        {
          "x": 1.25
        },
        "1\nEnd",
        "2\n↓",
        "3\nPgDn",
        {
          "h": 2
        },
        "Enter"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 6.25
        },
        "",
        {
          "w": 1.25
        },
        "AltGr",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Menu",
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "x": 0.25
        },
        "←",
        "↓",
        "→",
        {
          "x": 0.25,
          "w": 2
        },
        "0\nIns",
        ".\nDel"
      ]
    ]
  },
  {
    "name": "Default 60%",
    "group": "Standard Layouts",
    "data": [
      [
        "~\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "w": 2
        },
        "Backspace"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "w": 1.5
        },
        "|\n\\"
      ],
      [
        {
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "\"\n'",
        {
          "w": 2.25
        },
        "Enter"
      ],
      [
        {
          "w": 2.25
        },
        "Shift",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "w": 2.75
        },
        "Shift"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 6.25
        },
        "",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Menu",
        {
          "w": 1.25
        },
        "Ctrl"
      ]
    ]
  },
  {
    "name": "ISO 60%",
    "group": "Standard Layouts",
    "data": [
      [
        "¬\n`",
        "!\n1",
        "\"\n2",
        "£\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "w": 2
        },
        "Backspace"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "x": 0.25,
          "w": 1.25,
          "h": 2,
          "w2": 1.5,
          "h2": 1,
          "x2": -0.25
        },
        "Enter"
      ],
      [
        {
          "a": 4,
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "@\n'",
        "~\n#"
      ],
      [
        {
          "w": 1.25
        },
        "Shift",
        "|\n\\",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "w": 2.75
        },
        "Shift"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "a": 7,
          "w": 6.25
        },
        "",
        {
          "a": 4,
          "w": 1.25
        },
        "AltGr",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Menu",
        {
          "w": 1.25
        },
        "Ctrl"
      ]
    ]
  },
  {
    "name": "JD40",
    "group": "Standard Layouts",
    "data": [
      [
        "Esc",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "Back<br>Space"
      ],
      [
        {
          "w": 1.25
        },
        "Tab",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        {
          "w": 1.75
        },
        "Enter"
      ],
      [
        {
          "w": 1.75
        },
        "Shift",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n.",
        {
          "w": 1.25
        },
        "Shift",
        "Fn"
      ],
      [
        {
          "w": 1.25
        },
        "Hyper",
        "Super",
        "Meta",
        {
          "w": 6.25
        },
        "",
        {
          "w": 1.25
        },
        "Meta",
        {
          "w": 1.25
        },
        "Super"
      ]
    ]
  },
  {
    "name": "ErgoDox",
    "group": "Standard Layouts",
    "data": [
      [
        {
          "x": 3.5
        },
        "#\n3",
        {
          "x": 10.5
        },
        "*\n8"
      ],
      [
        {
          "y": -0.875,
          "x": 2.5
        },
        "@\n2",
        {
          "x": 1
        },
        "$\n4",
        {
          "x": 8.5
        },
        "&\n7",
        {
          "x": 1
        },
        "(\n9"
      ],
      [
        {
          "y": -0.875,
          "x": 5.5
        },
        "%\n5",
        "",
        {
          "x": 4.5
        },
        "",
        "^\n6"
      ],
      [
        {
          "y": -0.875,
          "w": 1.5
        },
        "",
        "!\n1",
        {
          "x": 14.5
        },
        ")\n0",
        {
          "w": 1.5
        },
        ""
      ],
      [
        {
          "y": -0.375,
          "x": 3.5
        },
        "E",
        {
          "x": 10.5
        },
        "I"
      ],
      [
        {
          "y": -0.875,
          "x": 2.5
        },
        "W",
        {
          "x": 1
        },
        "R",
        {
          "x": 8.5
        },
        "U",
        {
          "x": 1
        },
        "O"
      ],
      [
        {
          "y": -0.875,
          "x": 5.5
        },
        "T",
        {
          "h": 1.5
        },
        "",
        {
          "x": 4.5,
          "h": 1.5
        },
        "",
        "Y"
      ],
      [
        {
          "y": -0.875,
          "w": 1.5
        },
        "",
        "Q",
        {
          "x": 14.5
        },
        "P",
        {
          "w": 1.5
        },
        ""
      ],
      [
        {
          "y": -0.375,
          "x": 3.5
        },
        "D",
        {
          "x": 10.5
        },
        "K"
      ],
      [
        {
          "y": -0.875,
          "x": 2.5
        },
        "S",
        {
          "x": 1
        },
        "F",
        {
          "x": 8.5
        },
        "J",
        {
          "x": 1
        },
        "L"
      ],
      [
        {
          "y": -0.875,
          "x": 5.5
        },
        "G",
        {
          "x": 6.5
        },
        "H"
      ],
      [
        {
          "y": -0.875,
          "w": 1.5
        },
        "",
        "A",
        {
          "x": 14.5
        },
        ":\n;",
        {
          "w": 1.5
        },
        ""
      ],
      [
        {
          "y": -0.625,
          "x": 6.5,
          "h": 1.5
        },
        "",
        {
          "x": 4.5,
          "h": 1.5
        },
        ""
      ],
      [
        {
          "y": -0.75,
          "x": 3.5
        },
        "C",
        {
          "x": 10.5
        },
        "<\n,"
      ],
      [
        {
          "y": -0.875,
          "x": 2.5
        },
        "X",
        {
          "x": 1
        },
        "V",
        {
          "x": 8.5
        },
        "M",
        {
          "x": 1
        },
        ">\n."
      ],
      [
        {
          "y": -0.875,
          "x": 5.5
        },
        "B",
        {
          "x": 6.5
        },
        "N"
      ],
      [
        {
          "y": -0.875,
          "w": 1.5
        },
        "",
        "Z",
        {
          "x": 14.5
        },
        "?\n/",
        {
          "w": 1.5
        },
        ""
      ],
      [
        {
          "y": -0.375,
          "x": 3.5
        },
        "",
        {
          "x": 10.5
        },
        ""
      ],
      [
        {
          "y": -0.875,
          "x": 2.5
        },
        "",
        {
          "x": 1
        },
        "",
        {
          "x": 8.5
        },
        "",
        {
          "x": 1
        },
        ""
      ],
      [
        {
          "y": -0.75,
          "x": 0.5
        },
        "",
        "",
        {
          "x": 14.5
        },
        "",
        ""
      ],
      [
        {
          "r": 30,
          "rx": 6.5,
          "ry": 4.25,
          "y": -1,
          "x": 1
        },
        "",
        ""
      ],
      [
        {
          "h": 2
        },
        "",
        {
          "h": 2
        },
        "",
        ""
      ],
      [
        {
          "x": 2
        },
        ""
      ],
      [
        {
          "r": -30,
          "rx": 13,
          "y": -1,
          "x": -3
        },
        "",
        ""
      ],
      [
        {
          "x": -3
        },
        "",
        {
          "h": 2
        },
        "",
        {
          "h": 2
        },
        ""
      ],
      [
        {
          "x": -3
        },
        ""
      ]
    ]
  },
  {
    "name": "Atreus",
    "group": "Standard Layouts",
    "data": [
      [
        {
          "r": 10,
          "rx": 1
        },
        {
          "y": 0.5
        },
        "Q",
        {
          "y": -0.25
        },
        "W",
        {
          "y": -0.35
        },
        "E",
        {
          "y": 0.35
        },
        "R",
        {
          "y": 0.35
        },
        "T"
      ],
      [
        {
          "y": -0.1
        },
        "A",
        {
          "y": -0.25
        },
        "S",
        {
          "y": -0.35
        },
        "D",
        {
          "y": 0.35
        },
        "F",
        {
          "y": 0.35
        },
        "G"
      ],
      [
        {
          "y": -0.1
        },
        "Z",
        {
          "y": -0.25
        },
        "X",
        {
          "y": -0.35
        },
        "C",
        {
          "y": 0.35
        },
        "V",
        {
          "y": 0.35
        },
        "B"
      ],
      [
        {
          "y": -0.1
        },
        "Esc",
        {
          "y": -0.25
        },
        "Tab",
        {
          "y": -0.35
        },
        "super",
        {
          "y": 0.35
        },
        "Shift",
        {
          "y": 0.35
        },
        "Bksp",
        {
          "y": -0.75,
          "h": 1.5
        },
        "Ctrl"
      ],
      [
        {
          "r": -10,
          "rx": 7,
          "ry": 0.965
        },
        {
          "y": 0.5
        },
        "Y",
        {
          "y": -0.35
        },
        "U",
        {
          "y": -0.35
        },
        "I",
        {
          "y": 0.35
        },
        "O",
        {
          "y": 0.25
        },
        "P"
      ],
      [
        {
          "y": 0.1
        },
        "H",
        {
          "y": -0.35
        },
        "J",
        {
          "y": -0.35
        },
        "K",
        {
          "y": 0.35
        },
        "L",
        {
          "y": 0.25
        },
        ":\n;"
      ],
      [
        {
          "y": 0.1
        },
        "N",
        {
          "y": -0.35
        },
        "M",
        {
          "y": -0.35
        },
        "<\n,",
        {
          "y": 0.35
        },
        ">\n.",
        {
          "y": 0.25
        },
        "?\n/"
      ],
      [
        {
          "y": -0.65,
          "x": -1,
          "h": 1.5
        },
        "Alt",
        {
          "y": 0.75
        },
        "Space",
        {
          "y": -0.35
        },
        "fn",
        {
          "y": -0.35
        },
        "_\n-",
        {
          "y": 0.35
        },
        "\"\n'",
        {
          "y": 0.25
        },
        "Enter"
      ]
    ]
  },
  {
    "name": "Planck",
    "group": "Standard Layouts",
    "data": [
      [
        {
          "a": 7
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "Back Space"
      ],
      [
        "Esc",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ";",
        "'"
      ],
      [
        "Shift",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        ",",
        ".",
        "/",
        "Return"
      ],
      [
        "",
        "Ctrl",
        "Alt",
        "Super",
        "&dArr;",
        {
          "w": 2
        },
        "",
        "&uArr;",
        "&larr;",
        "&darr;",
        "&uarr;",
        "&rarr;"
      ]
    ]
  },
  {
    "name": "Kinesis Advantage",
    "group": "Standard Layouts",
    "data": [
      [
        {
          "f": 1,
          "f2": 2,
          "w": 0.675,
          "h": 0.85
        },
        "\nEsc",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF1",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF2",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF3",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF4",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF5",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF6",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF7",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "\nF8",
        {
          "x": 4.825,
          "w": 0.675,
          "h": 0.85
        },
        "Repeat Rate\nF9",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Disable Macro\nF10",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Macro\nF11",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Remap\nF12",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "PrintScr SysReq",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Scroll<br>lock",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Pause Break",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Keypad",
        {
          "x": 0.075,
          "w": 0.675,
          "h": 0.85
        },
        "Progrm"
      ],
      [
        {
          "x": 2.25,
          "f": 3
        },
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        {
          "x": 5.5
        },
        "^\n6",
        "&\n7\n\n\nNm Lk",
        "*\n8\n\n\n=",
        "(\n9\n\n\n="
      ],
      [
        {
          "y": -0.75,
          "w": 1.25
        },
        "+\n=",
        "!\n1",
        {
          "x": 13.5
        },
        ")\n0\n\n\n*",
        {
          "w": 1.25
        },
        "_\n-"
      ],
      [
        {
          "y": -0.25,
          "x": 2.25,
          "f": 6
        },
        "W",
        "E",
        "R",
        "T",
        {
          "x": 5.5
        },
        "Y",
        "U\n\n\n\n7",
        "I\n\n\n\n8",
        "O\n\n\n\n9"
      ],
      [
        {
          "y": -0.75,
          "f": 3,
          "w": 1.25
        },
        "\n\n\n\n\n\nTab",
        {
          "f": 6
        },
        "Q",
        {
          "x": 13.5
        },
        "P\n\n\n\n-",
        {
          "f": 3,
          "w": 1.25
        },
        "|\n\\"
      ],
      [
        {
          "y": -0.25,
          "x": 2.25,
          "f": 6
        },
        "S",
        "D",
        "F",
        "G",
        {
          "x": 5.5
        },
        "H",
        "J\n\n\n\n4",
        "K\n\n\n\n5",
        "L\n\n\n\n6"
      ],
      [
        {
          "y": -0.75,
          "f": 3,
          "w": 1.25
        },
        "\n\n\n\n\n\nCaps<br>Lock",
        {
          "f": 6
        },
        "A",
        {
          "x": 13.5,
          "f": 3
        },
        ":\n;\n\n\n+",
        {
          "w": 1.25
        },
        "\"\n'"
      ],
      [
        {
          "y": -0.25,
          "x": 2.25,
          "f": 6
        },
        "X",
        "C",
        "V",
        "B",
        {
          "x": 5.5
        },
        "N",
        "M\n\n\n\n1",
        {
          "f": 3
        },
        "<\n,\n\n\n2",
        ">\n.\n\n\n3"
      ],
      [
        {
          "y": -0.75,
          "w": 1.25
        },
        "\n\n\n\n\n\nShift",
        {
          "f": 6
        },
        "Z",
        {
          "x": 13.5,
          "f": 3
        },
        "?\n/\n\n\nEnter",
        {
          "w": 1.25
        },
        "\n\n\n\n\n\nShift"
      ],
      [
        {
          "y": -0.25,
          "x": 2.25
        },
        "|\n\\\n\n\nInsert",
        {
          "a": 5,
          "f": 5
        },
        "⇦\n\n\n\n⇦",
        "⇨\n\n\n\n⇨",
        {
          "x": 7.5
        },
        "⇧\n\n\n\n⇧",
        "⇩\n\n\n\n⇩",
        {
          "a": 4,
          "f": 3
        },
        "{\n[\n\n\n."
      ],
      [
        {
          "y": -0.75,
          "x": 1.25
        },
        "~\n`",
        {
          "x": 13.5
        },
        "}\n]\n\n\nEnter"
      ],
      [
        {
          "r": 15,
          "rx": 5.25,
          "ry": 4,
          "x": 1.5
        },
        "Ctrl",
        "Alt"
      ],
      [
        {
          "x": 0.5,
          "a": 5,
          "h": 2
        },
        "\n\n\n\n\n\nBack<br>Space",
        {
          "h": 2
        },
        "\n\n\n\n\n\nDelete",
        "\n\n\n\n\n\nHome"
      ],
      [
        {
          "x": 2.5
        },
        "\n\n\n\n\n\nEnd"
      ],
      [
        {
          "r": -15,
          "rx": 12.75,
          "x": -3.5,
          "a": 4
        },
        "Cmd\n\n\n\n\n\nWin",
        {
          "a": 5
        },
        "\n\n\n\n\n\nCtrl"
      ],
      [
        {
          "x": -3.5,
          "a": 6
        },
        "Page<br>Up",
        {
          "a": 5,
          "h": 2
        },
        "\n\n\n\n\n\nEnter",
        {
          "h": 2
        },
        "\n\n\n\n\n\nSpace"
      ],
      [
        {
          "x": -3.5,
          "a": 6
        },
        "Page<br>Down"
      ]
    ]
  },
  {
    "name": "Keycool 84",
    "group": "Standard Layouts",
    "data": [
      [
        {
          "a": 6
        },
        "Esc",
        "F1",
        "F2",
        "F3",
        "F4",
        "F5",
        "F6",
        "F7",
        "F8",
        "F9",
        "F10",
        "F11",
        "F12",
        {
          "a": 5
        },
        "PrtSc\nNmLk",
        "Pause\nScrLk",
        "Delete\nInsert"
      ],
      [
        {
          "a": 4
        },
        "~\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "a": 6,
          "w": 2
        },
        "Backspace",
        "Home"
      ],
      [
        {
          "a": 4,
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "w": 1.5
        },
        "|\n\\",
        {
          "a": 6
        },
        "Page Up"
      ],
      [
        {
          "a": 4,
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "\"\n'",
        {
          "a": 6,
          "w": 2.25
        },
        "Enter",
        "Page Down"
      ],
      [
        {
          "w": 2.25
        },
        "Shift",
        {
          "a": 4
        },
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "a": 6,
          "w": 1.75
        },
        "Shift",
        {
          "a": 7
        },
        "↑",
        {
          "a": 6
        },
        "End"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 6.25
        },
        "",
        "Alt",
        "Fn",
        "Ctrl",
        {
          "a": 7
        },
        "←",
        "↓",
        "→"
      ]
    ]
  },
  {
    "name": "Leopold FC660m",
    "group": "Standard Layouts",
    "data": [
      [
        "~\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "w": 2
        },
        "Backspace",
        {
          "x": 0.5
        },
        "Insert"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "w": 1.5
        },
        "|\n\\",
        {
          "x": 0.5
        },
        "Delete"
      ],
      [
        {
          "w": 1.75
        },
        "Caps Lock",
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        ":\n;",
        "\"\n'",
        {
          "w": 2.25
        },
        "Enter"
      ],
      [
        {
          "w": 2.25
        },
        "Shift",
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "w": 2.25
        },
        "Shift",
        "↑"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 6.25
        },
        "",
        {
          "w": 1.25
        },
        "Alt",
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Menu",
        "←",
        "↓",
        "→"
      ]
    ]
  },
  {
    "name": "Apple Wireless",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#dbdbdb",
        "name": "Apple Wireless Keyboard",
        "author": "Alistair Calder",
        "radii": "6px 6px 12px 12px / 18px 18px 12px 12px",
        "css": "@import url(http://fonts.googleapis.com/css?family=Varela+Round);\n\n#keyboard-bg { \n    background-image: linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 4%, rgba(255,255,255,0.3) 6%, rgba(0,0,0,0) 10%), \n                      linear-gradient(to right, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 100%) !important; \n}\n\n.keylabel {\n    font-family: 'volkswagen_serialregular';\n}\n\n/* Strangely, \"Volkswagen Serial\" doesn't have a tilde character */\n.varela { \n    font-family: 'Varela Round'; \n    display: inline-block; \n    font-size: inherit; \n    text-rendering: auto; \n    -webkit-font-smoothing: antialiased; \n    -moz-osx-font-smoothing: grayscale;\n    transform: translate(0, 0);\n}\n.varela-tilde:after { content: \"\\07e\"; }"
      },
      [
        {
          "y": 0.75,
          "t": "#666666",
          "p": "CHICKLET",
          "a": 7,
          "f": 2,
          "w": 1.0357,
          "h": 0.75
        },
        "esc",
        {
          "a": 4,
          "fa": [
            0,
            0,
            0,
            1
          ],
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF1",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF2",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF3",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF4",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF5",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF6",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF7\n\n\n\n\n\n<i class='fa fa-backward'></i>",
        {
          "fa": [
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            1
          ],
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF8\n\n\n\n\n\n<i class='fa fa-play'></i><i class='fa fa-pause'></i>",
        {
          "fa": [
            0,
            0,
            0,
            1
          ],
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF9\n\n\n\n\n\n<i class='fa fa-forward'></i>",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF10\n\n\n\n\n\n<i class='fa fa-volume-off'></i>",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF11\n\n\n\n\n\n<i class='fa fa-volume-down'></i>",
        {
          "w": 1.0357,
          "h": 0.75
        },
        "\n\n\nF12\n\n\n\n\n\n<i class='fa fa-volume-up'></i>",
        {
          "a": 7,
          "w": 1.0357,
          "h": 0.75
        },
        "<i class='fa fa-eject'></i>"
      ],
      [
        {
          "y": -0.25,
          "a": 5,
          "f": 5
        },
        "<i class=\"varela varela-tilde\"></i>\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "a": 4,
          "f": 2,
          "w": 1.5
        },
        "\n\n\ndelete"
      ],
      [
        {
          "w": 1.5
        },
        "\ntab",
        {
          "a": 7,
          "f": 5
        },
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        {
          "a": 5
        },
        "{\n[",
        "}\n]",
        "|\n\\"
      ],
      [
        {
          "a": 4,
          "f": 2,
          "fa": [
            1
          ],
          "w": 1.75
        },
        "<i class='kb kb-Multimedia-Record'></i>\ncaps lock",
        {
          "a": 7,
          "f": 5
        },
        "A",
        "S",
        "D",
        {
          "n": true
        },
        "F",
        "G",
        "H",
        {
          "n": true
        },
        "J",
        "K",
        "L",
        {
          "a": 5
        },
        ":\n;",
        "\"\n'",
        {
          "a": 4,
          "f": 2,
          "fa": [
            0,
            0,
            1
          ],
          "w": 1.75
        },
        "\n\nenter\nreturn"
      ],
      [
        {
          "w": 2.25
        },
        "\nshift",
        {
          "a": 7,
          "f": 5
        },
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        {
          "a": 5
        },
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "a": 4,
          "f": 2,
          "w": 2.25
        },
        "\n\n\nshift"
      ],
      [
        {
          "h": 1.111
        },
        "\nfn",
        {
          "h": 1.111
        },
        "\ncontrol",
        {
          "fa": [
            1
          ],
          "h": 1.111
        },
        "alt\noption",
        {
          "fa": [
            1,
            0,
            5
          ],
          "w": 1.25,
          "h": 1.111
        },
        "\n\n⌘\ncommand",
        {
          "a": 7,
          "w": 5,
          "h": 1.111
        },
        "",
        {
          "a": 4,
          "fa": [
            5
          ],
          "w": 1.25,
          "h": 1.111
        },
        "⌘\ncommand",
        {
          "fa": [
            5,
            0,
            1
          ],
          "h": 1.111
        },
        "\n\nalt\noption",
        {
          "x": 1,
          "a": 7,
          "f": 5,
          "h": 0.611
        },
        "↑"
      ],
      [
        {
          "y": -0.5,
          "x": 11.5,
          "h": 0.6111
        },
        "←",
        {
          "h": 0.6111
        },
        "↓",
        {
          "h": 0.6111
        },
        "→"
      ]
    ]
  },
  {
    "name": "GB: CCnG",
    "group": "Complex Samples",
    "data": [
      [
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "p": "DCS"
        },
        "Esc",
        {
          "x": 1,
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "F1",
        "F2",
        "F3",
        "F4",
        {
          "x": 0.5,
          "c": "#618a40",
          "t": "#eee2d0"
        },
        "F5",
        "F6",
        "F7",
        "F8",
        {
          "x": 0.5,
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "F9",
        "F10",
        "F11",
        "F12",
        {
          "x": 0.25,
          "c": "#618a40",
          "t": "#eee2d0"
        },
        "PrtSc",
        "Scroll Lock",
        "Pause\nBreak"
      ],
      [
        {
          "y": 0.5
        },
        "~\n`",
        {
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "w": 2
        },
        "Backspace",
        {
          "x": 0.25
        },
        "Insert",
        "Home",
        "PgUp",
        {
          "x": 0.25
        },
        "Num Lock",
        "/",
        "*",
        "-"
      ],
      [
        {
          "w": 1.5
        },
        "Tab",
        {
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        "{\n[",
        "}\n]",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "w": 1.5
        },
        "|\n\\",
        {
          "x": 0.25
        },
        "Delete",
        "End",
        "PgDn",
        {
          "x": 0.25,
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "7\nHome",
        "8\n↑",
        "9\nPgUp",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "h": 2
        },
        "+"
      ],
      [
        {
          "w": 1.25,
          "w2": 1.75,
          "l": true
        },
        "Caps Lock",
        {
          "x": 0.5,
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "A",
        "S",
        "D",
        {
          "n": true
        },
        "F",
        "G",
        "H",
        {
          "n": true
        },
        "J",
        "K",
        "L",
        ":\n;",
        "\"\n'",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "w": 2.25
        },
        "Enter",
        {
          "x": 3.5,
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "4\n←",
        "5",
        "6\n→"
      ],
      [
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "w": 2.25
        },
        "Shift",
        {
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "w": 2.75
        },
        "Shift",
        {
          "x": 1.25
        },
        "↑",
        {
          "x": 1.25,
          "c": "#eee2d0",
          "t": "#618a40"
        },
        "1\nEnd",
        "2\n↓",
        "3\nPgDn",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "h": 2
        },
        "Enter"
      ],
      [
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Alt",
        {
          "c": "#eee2d0",
          "t": "#618a40",
          "p": "DCS SPACE",
          "a": 7,
          "w": 6.25
        },
        "",
        {
          "c": "#618a40",
          "t": "#eee2d0",
          "p": "DCS",
          "a": 4,
          "w": 1.25
        },
        "Alt",
        {
          "w": 1.25
        },
        "Win",
        {
          "w": 1.25
        },
        "Menu",
        {
          "w": 1.25
        },
        "Ctrl",
        {
          "x": 0.25
        },
        "←",
        "↓",
        "→",
        {
          "x": 0.25,
          "c": "#eee2d0",
          "t": "#618a40",
          "w": 2
        },
        "0\nIns",
        ".\nDel"
      ]
    ]
  },
  {
    "name": "GB: Retro DSA",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#222222"
      },
      [
        {
          "c": "#7b9b48",
          "t": "#e4dedd",
          "p": "DSA",
          "a": 7,
          "f": 4
        },
        "ESC",
        {
          "x": 1,
          "c": "#483527",
          "f": 3
        },
        "F1",
        "F2",
        "F3",
        "F4",
        {
          "x": 0.5,
          "c": "#733636"
        },
        "F5",
        "F6",
        "F7",
        "F8",
        {
          "x": 0.5,
          "c": "#483527"
        },
        "F9",
        "F10",
        "F11",
        "F12",
        {
          "x": 0.25,
          "c": "#733636"
        },
        "PRINT",
        {
          "f": 2
        },
        "SCROLL LOCK",
        {
          "f": 3
        },
        "PAUSE"
      ],
      [
        {
          "y": 0.5,
          "c": "#483527",
          "a": 5,
          "f": 5
        },
        "~\n`",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "&mdash;\n&ndash;",
        "+\n=",
        {
          "c": "#733636",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "BACK SPACE",
        {
          "x": 0.25
        },
        "INS",
        "HOME",
        "PAGE UP",
        {
          "x": 0.25
        },
        "NUM LOCK",
        {
          "f": 6
        },
        "/",
        "*",
        "&ndash;"
      ],
      [
        {
          "f": 3,
          "w": 1.5
        },
        "TAB",
        {
          "c": "#483527",
          "f": 8
        },
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        {
          "a": 5,
          "f": 5
        },
        "{\n[",
        "}\n]",
        {
          "w": 1.5
        },
        "|\n\\",
        {
          "x": 0.25,
          "c": "#733636",
          "a": 7,
          "f": 3
        },
        "DEL",
        "END",
        "PAGE DOWN",
        {
          "x": 0.25,
          "c": "#483527",
          "f": 8
        },
        "7",
        "8",
        "9",
        {
          "c": "#733636",
          "f": 6,
          "h": 2
        },
        "+"
      ],
      [
        {
          "f": 3,
          "w": 1.75
        },
        "CAPS LOCK",
        {
          "c": "#483527",
          "f": 8
        },
        "A",
        "S",
        "D",
        {
          "n": true
        },
        "F",
        "G",
        "H",
        {
          "n": true
        },
        "J",
        "K",
        "L",
        {
          "a": 5,
          "f": 5
        },
        ":\n;",
        "\"\n'",
        {
          "c": "#7b9b48",
          "a": 7,
          "f": 3,
          "w": 2.25
        },
        "RETURN",
        {
          "x": 3.5,
          "c": "#483527",
          "f": 8
        },
        "4",
        {
          "n": true
        },
        "5",
        "6"
      ],
      [
        {
          "c": "#733636",
          "f": 3,
          "w": 2.25
        },
        "SHIFT",
        {
          "c": "#483527",
          "f": 8
        },
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        {
          "a": 5,
          "f": 5
        },
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "c": "#733636",
          "a": 7,
          "f": 3,
          "w": 2.75
        },
        "SHIFT",
        {
          "x": 1.25,
          "f": 6
        },
        "&#9652;",
        {
          "x": 1.25,
          "c": "#483527",
          "f": 8
        },
        "1",
        "2",
        "3",
        {
          "c": "#733636",
          "f": 3,
          "h": 2
        },
        "ENTER"
      ],
      [
        {
          "w": 1.25
        },
        "CTRL",
        {
          "w": 1.25
        },
        "WIN",
        {
          "w": 1.25
        },
        "ALT",
        {
          "c": "#483527",
          "p": "DSA SPACE",
          "w": 6.25
        },
        "",
        {
          "c": "#733636",
          "p": "DSA",
          "w": 1.25
        },
        "ALT",
        {
          "w": 1.25
        },
        "WIN",
        {
          "w": 1.25
        },
        "MENU",
        {
          "w": 1.25
        },
        "CTRL",
        {
          "x": 0.25,
          "f": 6
        },
        "&#9666;",
        "&#9662;",
        "&#9656;",
        {
          "x": 0.25,
          "c": "#483527",
          "f": 8,
          "w": 2
        },
        "0",
        "."
      ]
    ]
  },
  {
    "name": "Stealth Black",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#222222"
      },
      [
        {
          "c": "#282828",
          "t": "#aaaaaa",
          "p": "DCS",
          "a": 7
        },
        "\n\n\n\nEsc",
        {
          "x": 1
        },
        "\n\n\n\nF1",
        "\n\n\n\nF2",
        "\n\n\n\nF3",
        "\n\n\n\nF4",
        {
          "x": 0.5
        },
        "\n\n\n\nF5",
        "\n\n\n\nF6",
        "\n\n\n\nF7",
        "\n\n\n\nF8",
        {
          "x": 0.5
        },
        "\n\n\n\nF9",
        "\n\n\n\nF10",
        "\n\n\n\nF11",
        "\n\n\n\nF12",
        {
          "x": 0.25
        },
        "\n\n\n\nPrtScr",
        "\n\n\n\nS.Lock",
        "\n\n\n\nPause"
      ],
      [
        {
          "y": 0.5,
          "a": 3
        },
        "\n\n\n\n&nbsp;~\n`&nbsp;",
        "\n\n\n\n&nbsp;!\n1&nbsp;",
        "\n\n\n\n&nbsp;@\n2&nbsp;",
        "\n\n\n\n&nbsp;#\n3&nbsp;",
        "\n\n\n\n&nbsp;$\n4&nbsp;",
        "\n\n\n\n&nbsp;%\n5&nbsp;",
        "\n\n\n\n&nbsp;^\n6&nbsp;",
        "\n\n\n\n&nbsp;&\n7&nbsp;",
        "\n\n\n\n&nbsp;*\n8&nbsp;",
        "\n\n\n\n&nbsp;(\n9&nbsp;",
        "\n\n\n\n&nbsp;)\n0&nbsp;",
        "\n\n\n\n&nbsp;_\n-&nbsp;",
        "\n\n\n\n&nbsp;+\n=&nbsp;",
        {
          "a": 7,
          "w": 2
        },
        "\n\n\n\nBackspace",
        {
          "x": 0.25
        },
        "\n\n\n\nInsert",
        "\n\n\n\nHome",
        "\n\n\n\nPgUp",
        {
          "x": 0.25
        },
        "\n\n\n\nN.Lock",
        "\n\n\n\n/",
        "\n\n\n\n*",
        "\n\n\n\n-"
      ],
      [
        {
          "w": 1.5
        },
        "\n\n\n\nTab",
        "\n\n\n\nQ",
        "\n\n\n\nW",
        "\n\n\n\nE",
        "\n\n\n\nR",
        "\n\n\n\nT",
        "\n\n\n\nY",
        "\n\n\n\nU",
        "\n\n\n\nI",
        "\n\n\n\nO",
        "\n\n\n\nP",
        {
          "a": 3
        },
        "\n\n\n\n&nbsp;{\n[&nbsp;",
        "\n\n\n\n&nbsp;}\n]&nbsp;",
        {
          "w": 1.5
        },
        "\n\n\n\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|\n\\&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;",
        {
          "x": 0.25,
          "a": 7
        },
        "\n\n\n\nDelete",
        "\n\n\n\nEnd",
        "\n\n\n\nPgDn",
        {
          "x": 0.25,
          "a": 3
        },
        "\n\n\n\n7\nHome",
        "\n\n\n\n8\n↑",
        "\n\n\n\n9\nPgUp",
        {
          "a": 7,
          "h": 2
        },
        "\n\n\n\n+"
      ],
      [
        {
          "w": 1.75
        },
        "\n\n\n\nCaps Lock",
        "\n\n\n\nA",
        "\n\n\n\nS",
        "\n\n\n\nD",
        {
          "n": true
        },
        "\n\n\n\nF",
        "\n\n\n\nG",
        "\n\n\n\nH",
        {
          "n": true
        },
        "\n\n\n\nJ",
        "\n\n\n\nK",
        "\n\n\n\nL",
        {
          "a": 3
        },
        "\n\n\n\n&nbsp;:\n;&nbsp;",
        "\n\n\n\n&nbsp;\"\n'&nbsp;",
        {
          "a": 7,
          "w": 2.25
        },
        "\n\n\n\nEnter",
        {
          "x": 3.5,
          "a": 3
        },
        "\n\n\n\n4\n←",
        "\n\n\n\n5",
        "\n\n\n\n6\n→"
      ],
      [
        {
          "a": 7,
          "w": 2.25
        },
        "\n\n\n\nShift",
        "\n\n\n\nZ",
        "\n\n\n\nX",
        "\n\n\n\nC",
        "\n\n\n\nV",
        "\n\n\n\nB",
        "\n\n\n\nN",
        "\n\n\n\nM",
        {
          "a": 3
        },
        "\n\n\n\n&nbsp;<\n,&nbsp;",
        "\n\n\n\n&nbsp;>\n.&nbsp;",
        "\n\n\n\n&nbsp;?\n/&nbsp;",
        {
          "a": 7,
          "w": 2.75
        },
        "\n\n\n\nShift",
        {
          "x": 1.25
        },
        "\n\n\n\n↑",
        {
          "x": 1.25,
          "a": 3
        },
        "\n\n\n\n1\nEnd",
        "\n\n\n\n2\n↓",
        "\n\n\n\n3\nPgDn",
        {
          "a": 7,
          "h": 2
        },
        "\n\n\n\nEnter"
      ],
      [
        {
          "w": 1.25
        },
        "\n\n\n\nCtrl",
        {
          "w": 1.25
        },
        "\n\n\n\nWin",
        {
          "w": 1.25
        },
        "\n\n\n\nAlt",
        {
          "p": "DCS SPACE",
          "w": 6.25
        },
        "",
        {
          "p": "DCS",
          "w": 1.25
        },
        "\n\n\n\nAlt",
        {
          "w": 1.25
        },
        "\n\n\n\nWin",
        {
          "w": 1.25
        },
        "\n\n\n\nMenu",
        {
          "w": 1.25
        },
        "\n\n\n\nCtrl",
        {
          "x": 0.25
        },
        "\n\n\n\n←",
        "\n\n\n\n↓",
        "\n\n\n\n→",
        {
          "x": 0.25,
          "a": 3,
          "w": 2
        },
        "\n\n\n\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0\nIns&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;",
        "\n\n\n\n&nbsp;.\nDel&nbsp;"
      ]
    ]
  },
  {
    "name": "Televideo TS-800a",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#151A21"
      },
      [
        {
          "x": 0.25,
          "c": "#84877B",
          "t": "#EFF5DE;",
          "p": "DSA",
          "a": 5,
          "f": 2
        },
        "<u>&nbsp;SET&nbsp;UP&nbsp;</u>\nNO SCROLL",
        {
          "a": 7,
          "f": 7
        },
        "F1",
        "F2",
        "F3",
        "F4",
        "F5",
        "F6",
        "F7",
        "F8",
        "F9",
        "F10",
        "F11",
        {
          "f": 2
        },
        "LINE INSERT",
        "LINE DELETE",
        "CHAR INSERT",
        "CHAR DELETE",
        {
          "x": 0.5
        },
        "LINE ERASE",
        "PAGE ERASE",
        "SEND"
      ],
      [
        {
          "x": 0.25,
          "c": "#2A3233",
          "a": 5
        },
        "LOC<br><u>&nbsp;&nbsp;&nbsp;ESC&nbsp;&nbsp;&nbsp;</u>\nESC",
        {
          "f": 6
        },
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        "_\n-",
        "+\n=",
        "~\n`",
        "|\n\\",
        {
          "a": 7,
          "f": 2
        },
        "BACK SPACE",
        {
          "x": 0.5,
          "f": 9
        },
        "7",
        "8",
        "9"
      ],
      [
        {
          "x": 0.25,
          "f": 2,
          "w": 1.5
        },
        "TAB",
        {
          "f": 9
        },
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        {
          "a": 5,
          "f": 6
        },
        "[\n]",
        {
          "a": 7,
          "f": 2,
          "w": 1.5
        },
        "LINE<br>FEED",
        {
          "x": 0.75,
          "w": 1.25
        },
        "CLEAR SPACE",
        {
          "x": 0.5,
          "f": 9
        },
        "4",
        "5",
        "6"
      ],
      [
        {
          "c": "#84877B",
          "f": 2
        },
        "CTRL",
        {
          "c": "#2A3233"
        },
        "ALPHA LOCK",
        {
          "f": 9
        },
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        {
          "a": 5,
          "f": 6
        },
        ":\n;",
        "\"\n'",
        {
          "c": "#84877B",
          "a": 7,
          "f": 2,
          "w": 2,
          "w2": 0.75,
          "h2": 2,
          "x2": 1.25,
          "y2": -1
        },
        "RETURN",
        "BREAK",
        {
          "x": 0.75,
          "c": "#2A3233",
          "f": 9
        },
        "1",
        "2",
        "3"
      ],
      [
        {
          "f": 2
        },
        "BACK TAB",
        {
          "c": "#84877B",
          "w": 1.5
        },
        "SHIFT",
        {
          "c": "#2A3233",
          "f": 9
        },
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        {
          "a": 5,
          "f": 6
        },
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "c": "#84877B",
          "a": 7,
          "f": 2,
          "w": 1.5
        },
        "SHIFT",
        {
          "c": "#2A3233",
          "a": 5,
          "f": 6
        },
        "}\n{",
        {
          "c": "#84877B",
          "a": 7,
          "f": 2
        },
        "DEL",
        {
          "x": 0.75,
          "c": "#2A3233",
          "f": 9
        },
        ".",
        "0",
        ","
      ],
      [
        {
          "x": 1.25,
          "c": "#84877B",
          "f": 2
        },
        "PRINT",
        "FUNCT",
        {
          "c": "#2A3233",
          "f": 1,
          "w": 8,
          "p": "DSA SPACE"
        },
        "",
        {
          "c": "#84877B",
          "f": 2,
          "p": "DSA"
        },
        "HOME",
        {
          "f": 7
        },
        "&darr;",
        "&uarr;",
        "&larr;",
        "&rarr;",
        {
          "x": 0.5,
          "f": 2,
          "w": 1.5
        },
        "ENTER",
        {
          "c": "#2A3233",
          "f": 9
        },
        "-"
      ]
    ]
  },
  {
    "name": "Symbolics PN 364000",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#B1B1A3"
      },
      [
        {
          "c": "#93928A",
          "t": "#CCCCB7",
          "p": "SA",
          "a": 7,
          "w": 2
        },
        "FUNCTION",
        {
          "w": 2
        },
        "ESCAPE",
        {
          "w": 2
        },
        "REFRESH",
        {
          "f": 8,
          "w": 2
        },
        "&#9632;",
        {
          "w": 2
        },
        "&#9679;",
        {
          "w": 2
        },
        "&#9650;",
        {
          "f": 3,
          "w": 2
        },
        "CLEAR INPUT",
        {
          "w": 2
        },
        "SUSPEND",
        {
          "w": 2
        },
        "RESUME",
        {
          "w": 2
        },
        "ABORT"
      ],
      [
        {
          "w": 2
        },
        "NETWORK",
        {
          "c": "#474644",
          "f": 9
        },
        "<b>:</b>",
        {
          "a": 5,
          "f": 7
        },
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        {
          "f": 6
        },
        "&mdash;\n&ndash;",
        "+\n=",
        "~\n'",
        "{\n\\",
        "}\n|",
        {
          "c": "#93928A",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "HELP"
      ],
      [
        {
          "w": 2
        },
        "LOCAL",
        {
          "w": 1.5
        },
        "TAB",
        {
          "c": "#474644",
          "f": 9
        },
        "Q",
        "W",
        "E",
        "R",
        "T",
        "Y",
        "U",
        "I",
        "O",
        "P",
        {
          "a": 5,
          "f": 6
        },
        "[\n(",
        "]\n)",
        {
          "c": "#93928A",
          "a": 7,
          "f": 3
        },
        "BACK SPACE",
        {
          "w": 1.5
        },
        "PAGE",
        {
          "w": 2
        },
        "COMPLETE"
      ],
      [
        {
          "w": 2
        },
        "SELECT",
        {
          "w": 1.75
        },
        "RUB OUT",
        {
          "c": "#474644",
          "f": 9
        },
        "A",
        "S",
        "D",
        "F",
        "G",
        "H",
        "J",
        "K",
        "L",
        {
          "a": 5,
          "f": 6
        },
        ":\n;",
        "\"\n'",
        {
          "c": "#93928A",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "RETURN",
        {
          "w": 1.25
        },
        "LINE",
        {
          "w": 2
        },
        "END"
      ],
      [
        {
          "t": "#474644"
        },
        "CAPS LOCK",
        {
          "w": 1.25
        },
        "SYMBOL",
        {
          "w": 2
        },
        "SHIFT",
        {
          "c": "#474644",
          "t": "#CCCCB7",
          "f": 9
        },
        "Z",
        "X",
        "C",
        "V",
        "B",
        "N",
        "M",
        {
          "a": 5,
          "f": 6
        },
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "c": "#93928A",
          "t": "#474644",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "SHIFT",
        {
          "w": 1.25
        },
        "SYMBOL",
        {
          "w": 1.25
        },
        "REPEAT",
        {
          "w": 1.25
        },
        "MODE LOCK"
      ],
      [
        "HYPER",
        "SUPER",
        "META",
        {
          "w": 1.75
        },
        "CONTROL",
        {
          "t": "#CCCCB7",
          "p": "SA SPACE",
          "w": 9
        },
        "",
        {
          "t": "#474644",
          "p": "SA",
          "w": 1.75
        },
        "CONTROL",
        "META",
        "SUPER",
        "HYPER",
        {
          "t": "#CCCCB7",
          "w": 1.5
        },
        "SCROLL"
      ]
    ]
  },
  {
    "name": "Symbolics SpaceCadet",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#dbd3d3"
      },
      [
        {
          "c": "#0073a2",
          "t": "#CCCCB7",
          "p": "SA",
          "a": 7,
          "w": 2
        },
        "MACRO",
        {
          "w": 2
        },
        "TERMINAL",
        {
          "w": 2
        },
        "QUOTE",
        {
          "w": 2
        },
        "OVER<BR>STRIKE",
        {
          "w": 2
        },
        "CLEAR<br>INPUT",
        {
          "w": 2
        },
        "CLEAR<br>SCREEN",
        {
          "w": 2
        },
        "HOLD<br>OUTPUT",
        {
          "w": 2
        },
        "STOP<br>OUTPUT",
        {
          "w": 2
        },
        "ABORT",
        {
          "w": 2
        },
        "BREAK",
        {
          "w": 2
        },
        "RESUME",
        {
          "w": 2
        },
        "CALL"
      ],
      [
        {
          "c": "#6e6d6b",
          "f": 4
        },
        "&#8544;",
        "&#8545;",
        {
          "c": "#0073a2",
          "f": 3,
          "w": 2
        },
        "SYSTEM",
        {
          "c": "#6e6d6b",
          "a": 5,
          "f": 7
        },
        "±\n:",
        "!\n1",
        "@\n2",
        "#\n3",
        "$\n4",
        "%\n5",
        "^\n6",
        "&\n7",
        "*\n8",
        "(\n9",
        ")\n0",
        {
          "w": 1.5
        },
        "&mdash;\n&ndash;",
        {
          "w": 1.5
        },
        "+\n=",
        "<\n{",
        ">\n}",
        {
          "c": "#0073a2",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "STATUS",
        {
          "c": "#6e6d6b",
          "a": 5,
          "f": 8
        },
        "\n\n\n\n\n\n&#9757",
        "\n\n\n\n\n\n&#9759;"
      ],
      [
        {
          "a": 7,
          "f": 4
        },
        "&#8546;",
        {
          "p": "SA mono"
        },
        "&#8547;",
        {
          "c": "#0073a2",
          "p": "SA",
          "f": 3,
          "w": 2
        },
        "NETWORK",
        {
          "w": 1.5
        },
        "TAB",
        {
          "c": "#6e6d6b",
          "a": 5,
          "f": 7
        },
        "&#8743;\nQ",
        "&#8744;\nW",
        "&#8745;\nE",
        "&#8746;\nR",
        "&#8834;\nT",
        "&#8835;\nY",
        "&#8704;\nU",
        "&#8734;\nI",
        "&#8707;\nO",
        "&#8706;\nP",
        "[\n(",
        "]\n)",
        {
          "f": 6
        },
        "~\n`",
        {
          "w": 1.5
        },
        "|\n\\",
        {
          "c": "#0073a2",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "DELETE",
        {
          "c": "#6e6d6b",
          "a": 5,
          "f": 8
        },
        "\n\n\n\n\n\n&#9756;",
        "\n\n\n\n\n\n&#9758;"
      ],
      [
        {
          "c": "#0073a2",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "MODE<br>LOCK",
        {
          "w": 2
        },
        "ALT MODE",
        {
          "w": 1.75
        },
        "RUB OUT",
        {
          "c": "#6e6d6b",
          "a": 5,
          "f": 7
        },
        "&#8869;\nA",
        "&#8868;\nS",
        "&#8866;\nD",
        {
          "n": true
        },
        "&#8867;\nF",
        "&#8593;\nG",
        "&#8595;\nH",
        {
          "n": true
        },
        "&#8592;\nJ",
        "&#8594;\nK",
        "&#8596;\nL",
        ":\n;",
        "\"\n'",
        {
          "c": "#0073a2",
          "a": 7,
          "f": 3,
          "w": 2
        },
        "RETURN",
        {
          "w": 1.25
        },
        "LINE",
        {
          "w": 2
        },
        "END",
        {
          "w": 2
        },
        "HELP"
      ],
      [
        {
          "t": "#212224"
        },
        "CAPS LOCK",
        {
          "w": 1.5
        },
        "TOP",
        {
          "w": 1.5
        },
        "GREEK",
        {
          "x": 0.5,
          "w": 1.25,
          "w2": 2.25,
          "x2": -0.5,
          "l": true
        },
        "SHIFT",
        {
          "x": 0.5,
          "c": "#6e6d6b",
          "t": "#CCCCB7",
          "a": 5,
          "f": 7
        },
        "&#8970;\nZ",
        "&#8968;\nX",
        "&#8800;\nC",
        "&#8771;\nV",
        "&#8801;\nB",
        "&#8804;\nN",
        "&#8805;\nM",
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "x": 0.5,
          "c": "#0073a2",
          "t": "#212224",
          "a": 7,
          "f": 3,
          "w": 1.25,
          "w2": 2.25,
          "x2": -0.5,
          "l": true
        },
        "SHIFT",
        {
          "x": 0.5,
          "w": 1.5
        },
        "GREEK",
        {
          "w": 1.5
        },
        "TOP",
        {
          "w": 1.5
        },
        "REPEAT",
        "MODE LOCK"
      ],
      [
        {
          "w": 1.5
        },
        "HYPER",
        {
          "w": 1.5
        },
        "SUPER",
        {
          "w": 1.5
        },
        "META",
        {
          "x": 2.25,
          "t": "#CCCCB7",
          "p": "SA SPACE",
          "w": 9
        },
        "",
        {
          "x": 0.5,
          "t": "#212224",
          "p": "SA",
          "w": 1.75
        },
        "CONTROL",
        {
          "x": 1.5,
          "w": 1.5
        },
        "META",
        {
          "w": 1.5
        },
        "SUPER",
        {
          "w": 1.5
        },
        "HYPER"
      ],
      [
        {
          "rx": 5,
          "ry": 5,
          "x": -0.5,
          "w": 1.75
        },
        "CONTROL"
      ]
    ]
  },
  {
    "name": "Commodore VIC-20",
    "group": "Complex Samples",
    "data": [
      {
        "backcolor": "#e8e1ca",
        "css": "@font-face {\n  font-family: 'C64ProMono';\n  src: url(\"/fonts/C64_Pro_Mono-STYLE.eot\");\n  src: url(\"/fonts/C64_Pro_Mono-STYLE.eot?#iefix\") format('embedded-opentype'),\n       url(\"/fonts/C64_Pro_Mono-STYLE.woff\") format('woff'),\n       url(\"/fonts/C64_Pro_Mono-STYLE.ttf\") format('truetype'),\n       url(\"/fonts/C64_Pro_Mono-STYLE.svg#C64ProMono\") format('svg');\n  font-weight: normal;\n  font-style: normal;\n}\n\n.petscii {\n  display: inline-block;\n  font: normal normal normal 14px/1 C64ProMono;\n  font-size: inherit;\n  text-rendering: auto;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  transform: translate(0, 0);\n  border: solid 1px;\n}\n.keylabel9 .petscii , .keylabel10 .petscii , .keylabel11 .petscii {\n  font-size: 6px !important;\n}\n  \n.petscii-bar-bottom-left:after { content: \"\\0ee4c\"; }\n.petscii-bar-bottom-right:after { content: \"\\0ee7a\"; }\n.petscii-bar-horz-0:after { content: \"\\0ee63\"; } \n.petscii-bar-horz-1:after { content: \"\\0ee45\"; }\n.petscii-bar-horz-2:after { content: \"\\0ee44\"; }\n.petscii-bar-horz-3:after { content: \"\\0ee43\"; }\n.petscii-bar-horz-4:after { content: \"\\0ee46\"; }\n.petscii-bar-horz-5:after { content: \"\\0ee46\"; }\n.petscii-bar-horz-6:after { content: \"\\0ee52\"; }\n.petscii-bar-horz-7:after { content: \"\\0ee64\"; } \n.petscii-bar-top-left:after { content: \"\\0ee4f\"; }\n.petscii-bar-top-right:after { content: \"\\0ee50\"; }\n.petscii-bar-vert-0:after { content: \"\\0ee65\"; } \n.petscii-bar-vert-1:after { content: \"\\0ee54\"; }\n.petscii-bar-vert-2:after { content: \"\\0ee47\"; }\n.petscii-bar-vert-3:after { content: \"\\0ee42\"; }\n.petscii-bar-vert-4:after { content: \"\\0ee42\"; }\n.petscii-bar-vert-5:after { content: \"\\0ee48\"; }\n.petscii-bar-vert-6:after { content: \"\\0ee59\"; }\n.petscii-bar-vert-7:after { content: \"\\0ee67\"; } \n.petscii-block-horz-0:after { content: \"\\0ee63\"; } \n.petscii-block-horz-1:after { content: \"\\0ee77\"; } \n.petscii-block-horz-2:after { content: \"\\0ee78\"; } \n.petscii-block-horz-3:after { content: \"\\0ee62\"; } \n.petscii-block-horz-4:after { content: \"\\0ee79\"; } \n.petscii-block-horz-5:after { content: \"\\0ee6f\"; } \n.petscii-block-horz-6:after { content: \"\\0ee64\"; } \n.petscii-block-vert-0:after { content: \"\\0ee65\"; } \n.petscii-block-vert-1:after { content: \"\\0ee74\"; } \n.petscii-block-vert-2:after { content: \"\\0ee75\"; } \n.petscii-block-vert-3:after { content: \"\\0ee61\"; } \n.petscii-block-vert-4:after { content: \"\\0ee76\"; } \n.petscii-block-vert-5:after { content: \"\\0ee6a\"; } \n.petscii-block-vert-6:after { content: \"\\0ee67\"; } \n.petscii-checkerboard:after { content: \"\\0ee7f\"; } \n.petscii-circle-filled:after { content: \"\\0ee51\"; }\n.petscii-circle-open:after { content: \"\\0ee57\"; }\n.petscii-club:after { content: \"\\0ee58\"; }\n.petscii-corner-round-bottom-left:after { content: \"\\0ee49\"; }\n.petscii-corner-round-bottom-right:after { content: \"\\0ee55\"; }\n.petscii-corner-round-top-left:after { content: \"\\0ee4b\"; }\n.petscii-corner-round-top-right:after { content: \"\\0ee4a\"; }\n.petscii-corner-square-bottom-left-filled:after { content: \"\\0ee7b\"; } \n.petscii-corner-square-bottom-left:after { content: \"\\0ee6e\"; } \n.petscii-corner-square-bottom-right-filled:after { content: \"\\0ee6c\"; } \n.petscii-corner-square-bottom-right:after { content: \"\\0ee70\"; } \n.petscii-corner-square-top-left-filled:after { content: \"\\0ee7e\"; } \n.petscii-corner-square-top-left:after { content: \"\\0ee7d\"; } \n.petscii-corner-square-top-right-filled:after { content: \"\\0ee7c\"; } \n.petscii-corner-square-top-right:after { content: \"\\0ee6d\"; } \n.petscii-cross-diag:after { content: \"\\0ee56\"; }\n.petscii-cross:after { content: \"\\0ee5b\"; }\n.petscii-diag-bottom-top-filled:after { content: \"\\0ee69\"; }\n.petscii-diag-bottom-top:after { content: \"\\0ee4e\"; }\n.petscii-diag-top-bottom-filled:after { content: \"\\0ee5f\"; } \n.petscii-diag-top-bottom:after { content: \"\\0ee4d\"; }\n.petscii-diamond:after { content: \"\\0ee5a\"; }\n.petscii-halftone-bottom:after { content: \"\\0ee68\"; } \n.petscii-halftone-left:after { content: \"\\0ee5c\"; }\n.petscii-halftone:after { content: \"\\0ee66\"; }\n.petscii-heart:after { content: \"\\0ee53\"; }\n.petscii-spade:after { content: \"\\0ee41\"; }\n.petscii-tbar-down:after { content: \"\\0ee72\"; } \n.petscii-tbar-left:after { content: \"\\0ee73\"; } \n.petscii-tbar-right:after { content: \"\\0ee6b\"; } \n.petscii-tbar-up:after { content: \"\\0ee71\"; }"
      },
      [
        {
          "x": 0.25,
          "c": "#413c2c",
          "t": "#f1ecda",
          "p": "SA R1",
          "a": 7,
          "f": 7
        },
        "←",
        {
          "a": 5
        },
        "!\n1\n\n\nBLK",
        {
          "f": 9,
          "f2": 7
        },
        "\"\n2\n\n\nWHT",
        {
          "f": 5,
          "f2": 7
        },
        "#\n3\n\n\nRED",
        "$\n4\n\n\nCYN",
        {
          "f": 7
        },
        "%\n5\n\n\nPUR",
        {
          "f": 6,
          "f2": 7
        },
        "&\n6\n\n\nGRN",
        {
          "f": 9,
          "f2": 7
        },
        "’\n7\n\n\nBLU",
        {
          "f": 7
        },
        "(\n8\n\n\nYEL",
        ")\n9\n\n\nRVS ON",
        "\n0\n\n\nRVS OFF",
        {
          "f": 9,
          "a": 7
        },
        "+\n\n\n\n<i class='petscii petscii-halftone'></i> <i class='petscii petscii-cross'></i>",
        "-\n\n\n\n<i class='petscii petscii-halftone-left'></i> <i class='petscii petscii-bar-vert-4'></i>",
        "£\n\n\n\n<i class='petscii petscii-halftone-bottom'></i> <i class='petscii petscii-diag-bottom-top-filled'></i>",
        {
          "f": 5,
          "a": 5
        },
        "CLR\nHOME",
        "INST\nDEL",
        {
          "x": 1.25,
          "c": "#e9bf69",
          "f": 9,
          "w": 1.5,
          "a": 7
        },
        "f 1\n\n\n\nf 2"
      ],
      [
        {
          "x": 0.25,
          "c": "#413c2c",
          "p": "SA R2",
          "f": 4,
          "w": 1.5,
          "a": 7
        },
        "C T R L",
        {
          "f": 7
        },
        "Q\n\n\n\n<i class='petscii petscii-tbar-right'></i> <i class='petscii petscii-circle-filled'></i>",
        "W\n\n\n\n<i class='petscii petscii-tbar-left'></i> <i class='petscii petscii-circle-open'></i>",
        "E\n\n\n\n<i class='petscii petscii-tbar-up'></i> <i class='petscii petscii-bar-horz-1'></i>",
        "R\n\n\n\n<i class='petscii petscii-tbar-down'></i> <i class='petscii petscii-bar-horz-6'></i>",
        "T\n\n\n\n<i class='petscii petscii-bar-horz-0'></i> <i class='petscii petscii-bar-vert-1'></i>",
        "Y\n\n\n\n<i class='petscii petscii-block-horz-1'></i> <i class='petscii petscii-bar-vert-6'></i>",
        "U\n\n\n\n<i class='petscii petscii-block-horz-2'></i> <i class='petscii petscii-corner-round-bottom-right'></i>",
        "I\n\n\n\n<i class='petscii petscii-block-horz-3'></i> <i class='petscii petscii-corner-round-bottom-left'></i>",
        "O\n\n\n\n<i class='petscii petscii-block-horz-4'></i> <i class='petscii petscii-bar-top-left'></i>",
        "P\n\n\n\n<i class='petscii petscii-block-horz-5'></i> <i class='petscii petscii-bar-top-right'></i>",
        "@\n\n\n\n<i class='petscii petscii-bar-horz-7'></i> <i class='petscii petscii-bar-bottom-right'></i>",
        {
          "f": 9
        },
        "*\n\n\n\n<i class='petscii petscii-diag-top-bottom-filled'></i> <i class='petscii petscii-bar-horz-4'></i>",
        {
          "f": 7
        },
        "↑\n\n\n\nπ",
        {
          "f": 4,
          "w": 1.5
        },
        "RESTORE",
        {
          "x": 1.25,
          "c": "#e9bf69",
          "f": 9,
          "w": 1.5
        },
        "f 3\n\n\n\nf 4"
      ],
      [
        {
          "c": "#413c2c",
          "p": "SA R4",
          "f": 3
        },
        "RUN STOP",
        "SHIFT LOCK",
        {
          "f": 7
        },
        "A\n\n\n\n<i class='petscii petscii-corner-square-bottom-right'></i> <i class='petscii petscii-spade'></i>",
        "S\n\n\n\n<i class='petscii petscii-corner-square-bottom-left'></i> <i class='petscii petscii-heart'></i>",
        "D\n\n\n\n<i class='petscii petscii-corner-square-bottom-right-filled'></i> <i class='petscii petscii-bar-horz-2'></i>",
        "F\n\n\n\n<i class='petscii petscii-corner-square-bottom-left-filled'></i> <i class='petscii petscii-bar-horz-5'></i>",
        "G\n\n\n\n<i class='petscii petscii-bar-vert-0'></i> <i class='petscii petscii-bar-vert-2'></i>",
        "H\n\n\n\n<i class='petscii petscii-block-vert-1'></i> <i class='petscii petscii-bar-vert-5'></i>",
        "J\n\n\n\n<i class='petscii petscii-block-vert-2'></i> <i class='petscii petscii-corner-round-top-right'></i>",
        "K\n\n\n\n<i class='petscii petscii-block-vert-3'></i> <i class='petscii petscii-corner-round-top-left'></i>",
        "L\n\n\n\n<i class='petscii petscii-block-vert-4'></i> <i class='petscii petscii-bar-bottom-left'></i>",
        {
          "f": 6,
          "a": 5
        },
        "[\n:",
        "]\n;",
        {
          "f": 7,
          "a": 7
        },
        "=",
        {
          "f": 4,
          "w": 2
        },
        "RETURN",
        {
          "x": 1.5,
          "c": "#e9bf69",
          "f": 9,
          "w": 1.5
        },
        "f 5\n\n\n\nf6"
      ],
      [
        {
          "c": "#413c2c",
          "p": "SA R5",
          "f": 7
        },
        "C=",
        {
          "f": 4,
          "w": 1.5
        },
        "S H I F T",
        {
          "f": 7
        },
        "Z\n\n\n\n<i class='petscii petscii-corner-square-top-right'></i> <i class='petscii petscii-diamond'></i>",
        "X\n\n\n\n<i class='petscii petscii-corner-square-top-left'></i> <i class='petscii petscii-club'></i>",
        "C\n\n\n\n<i class='petscii petscii-corner-square-top-right-filled'></i> <i class='petscii petscii-bar-horz-3'></i>",
        "V\n\n\n\n<i class='petscii petscii-corner-square-top-left-filled'></i> <i class='petscii petscii-cross-diag'></i>",
        "B\n\n\n\n<i class='petscii petscii-checkerboard'></i> <i class='petscii petscii-bar-vert-3'></i>",
        "N\n\n\n\n<i class='petscii petscii-block-vert-5'></i> <i class='petscii petscii-diag-bottom-top'></i>",
        "M\n\n\n\n<i class='petscii petscii-bar-vert-7'></i> <i class='petscii petscii-diag-top-bottom'></i>",
        {
          "f": 6,
          "a": 5
        },
        "<\n,",
        ">\n.",
        "?\n/",
        {
          "f": 4,
          "w": 1.5,
          "a": 7
        },
        "S H I F T",
        {
          "f": 3,
          "a": 5
        },
        "&#x021d1;\n&#x021d3;\n\n\n\n\nCRSR",
        "&#x021d0;\n&#x021d2;\n\n\n\n\nCRSR",
        {
          "x": 1.5,
          "c": "#e9bf69",
          "f": 9,
          "w": 1.5,
          "a": 7
        },
        "f 7\n\n\n\nf 8"
      ],
      [
        {
          "x": 2.75,
          "c": "#413c2c",
          "p": "SA SPACE",
          "a": 4,
          "f": 3,
          "w": 9
        },
        ""
      ]
    ]
  },
  {
    "name": "Programmer's Keyboard",
    "group": "Complex Samples",
    "data": [
      {
        "name": "Programmer's Keyboard 1.99",
        "author": "Ian Douglas",
        "background": {
          "name": "Mahogany Red",
          "style": "background-image: url('/bg/wood/Red_Mahogany_Wood.jpg');"
        },
        "radii": "30px 30px 50% 50%",
        "switchMount": "cherry",
        "switchBrand": "cherry",
        "switchType": "MX1A-G1xx",
        "plate": true,
        "pcb": false
      },
      [
        {
          "x": 23,
          "a": 7,
          "d": true
        },
        ""
      ],
      [
        {
          "y": -0.62,
          "x": 1.25,
          "c": "#857eb1",
          "a": 4,
          "f": 6
        },
        "\n<img src='http://i.imgur.com/QtgaNKa.png' width='20'>",
        {
          "c": "#b81b24",
          "a": 5,
          "f": 5,
          "f2": 3
        },
        "<img src=\"http://i.imgur.com/NSggfPa.png\" width=\"15\">\n ",
        "<img src=\"http://i.imgur.com/NSggfPa.png\" width=\"15\">\n",
        {
          "x": 0.75,
          "c": "#d9dae0",
          "a": 4,
          "f": 3
        },
        "\nF1 ",
        "\nF2",
        "\nF3",
        "\nF4",
        {
          "x": 1
        },
        "\nF5",
        "\nF6",
        "\nF7",
        "\nF8",
        {
          "x": 1
        },
        "\nF9",
        "\nF10",
        "\nF11",
        "\nF12",
        {
          "x": 0.75,
          "c": "#857eb1",
          "t": "#000000\n\n\n\n\n\n\n#0000ff",
          "f": 5
        },
        "\n⎙\n\n\n\n\n\n",
        {
          "c": "#c4c8c5",
          "t": "#000000",
          "f": 3,
          "f2": 6
        },
        "\n<i class=\"fa fa-lock\"></i>⇳",
        {
          "c": "#857eb1",
          "t": "#000000\n\n\n\n\n\n\n#0000ff",
          "fa": [
            0,
            0,
            6,
            6,
            6,
            6,
            6,
            6
          ]
        },
        "\n\n\n\n\n\n\n"
      ],
      [
        {
          "y": 0.07000000000000006,
          "x": 10,
          "c": "#cccccc",
          "t": "#B22222",
          "a": 5,
          "d": true
        },
        "<i class=\"fa fa-circle\"></i>\n\n\n\n\n\n<img src=\"http://i.imgur.com/nUkQS0u.png\" width=\"15\">"
      ],
      [
        {
          "y": -0.9700000000000002,
          "x": 11,
          "c": "#d9dae0",
          "t": "#32CD32\n\n\n\n\n\n#fdd017",
          "d": true
        },
        "<i class=\"fa fa-circle\"></i>\n\n\n\n\n\n<i class=\"fa fa-lock\"></i>",
        {
          "t": "#ffffff\n\n\n\n\n\n#fdd017",
          "fa": [
            0,
            0,
            6,
            6,
            6,
            6,
            4
          ],
          "d": true
        },
        "<i class=\"fa fa-circle\"></i>\n\n\n\n\n\n⇳",
        {
          "t": "#0000CD\n\n\n\n\n\n#fdd017",
          "d": true
        },
        "<i class=\"fa fa-circle\"></i>\n\n\n\n\n\n▮"
      ],
      [
        {
          "y": -0.3500000000000001,
          "x": 9.5,
          "c": "#c7c3b4",
          "t": "#000000",
          "a": 4,
          "f2": 5
        },
        "\n[",
        {
          "c": "#95bfe8"
        },
        "\n7",
        "\n8",
        "\n9",
        {
          "c": "#c7c3b4"
        },
        "\n]"
      ],
      [
        {
          "x": 9.5
        },
        "\n(",
        {
          "c": "#95bfe8"
        },
        "\n4",
        {
          "n": true
        },
        "\n5",
        "\n6",
        {
          "c": "#c7c3b4"
        },
        "\n)"
      ],
      [
        {
          "x": 9.5
        },
        "\n{",
        {
          "c": "#95bfe8"
        },
        "\n1",
        "\n2",
        "\n3",
        {
          "c": "#c7c3b4"
        },
        "\n}"
      ],
      [
        {
          "x": 9.5
        },
        "\n<",
        {
          "c": "#95bfe8",
          "t": "#7f007f\n#000",
          "f": 2,
          "f2": 3
        },
        "<i class=\"fa fa-volume-off\"></i>\n0",
        "\n00",
        "\n000",
        {
          "c": "#c7c3b4",
          "t": "#000000",
          "f2": 5
        },
        "\n>"
      ],
      [
        {
          "x": 9.5,
          "c": "#95bfe8",
          "t": "#7f007f\n#000\n\n\n#f00\n#f00",
          "a": 0,
          "f": 3,
          "f2": 5
        },
        "<i class=\"fa fa-volume-down\"></i>\n-\n\n\n-\n_",
        {
          "t": "#7f007f\n#000",
          "a": 4
        },
        "<i class=\"fa fa-volume-up\"></i>\n+",
        {
          "f": 2,
          "f2": 5
        },
        "\n=",
        "\n*",
        "\n/"
      ],
      [
        {
          "y": 0.25,
          "x": 9.5,
          "c": "#c4c8c5",
          "t": "#000000"
        },
        "\n⇞",
        "\n↶",
        {
          "f2": 4
        },
        "\n<i class=\"fa fa-file-o\"></i>",
        {
          "f2": 5
        },
        "\n↷",
        {
          "f": 3
        },
        "\n⌦"
      ],
      [
        {
          "y": 1.7763568394002505e-15,
          "x": 9.5,
          "f2": 5
        },
        "\n⇟",
        "\n",
        "\n",
        "\n",
        {
          "f": 5
        },
        "\n⌶ ▮"
      ],
      [
        {
          "x": 9.5,
          "a": 7,
          "w": 5,
          "h": 0.5,
          "d": true
        },
        ""
      ],
      [
        {
          "y": 0.9199999999999999,
          "x": 10.75,
          "c": "#cccccc",
          "a": 4,
          "f": 3,
          "d": true
        },
        "<img src='http://i.imgur.com/Xfg6T0f.png' width='100'>"
      ],
      [
        {
          "r": 15,
          "y": -11.450000000000001,
          "x": 3,
          "c": "#c7c3b4",
          "f2": 5
        },
        "0\n`"
      ],
      [
        {
          "y": -0.9999999999999997,
          "x": 4
        },
        "1\n!",
        "2\n@",
        {
          "t": "#000000\n\n\n\n\n\n\n#0000ff"
        },
        "3\n#\n\n\n\n\n\n₤",
        "4\n$\n\n\n\n\n\n¥",
        "5\n%\n\n\n\n\n\n€"
      ],
      [
        {
          "x": 2.5,
          "c": "#c4c8c5",
          "t": "#000000",
          "f": 3,
          "w": 1.5
        },
        "⌫\n⌦",
        {
          "c": "#e5dbca",
          "t": "#000000\n\n\n\n#f00",
          "a": 0,
          "fa": [
            0,
            0,
            5,
            5,
            5
          ]
        },
        "Q\nq\n\n\nQ",
        "D\nd\n\n\nW",
        "R\nr\n\n\nE",
        "W\nw\n\n\nR",
        "B\nb\n\n\nT",
        {
          "c": "#c7c3b4",
          "t": "#000000",
          "a": 4,
          "f2": 5
        },
        "\n'"
      ],
      [
        {
          "x": 2.5,
          "c": "#c4c8c5",
          "f": 9,
          "w": 1.5
        },
        "←\n→",
        {
          "c": "#e5dbca",
          "t": "#000000\n\n\n\n#f00\n\n\n#0000ff",
          "a": 0,
          "f": 3
        },
        "A\na\n\n\nA\n\n\n<i class=\"fa fa-file-o\"></i>",
        {
          "t": "#000000\n\n\n\n#f00"
        },
        "S\ns\n\n\nS",
        "H\nh\n\n\nD",
        {
          "n": true
        },
        "T\nt\n\n\nF",
        "G\ng\n\n\nG",
        {
          "c": "#c7c3b4",
          "t": "#000000",
          "a": 4,
          "f2": 9
        },
        "\n,"
      ],
      [
        {
          "x": 2.5,
          "c": "#c4c8c5",
          "f2": 6,
          "w": 1.5
        },
        "<i class=\"fa fa-lock\"></i> <i class=\"fa fa-unlock\"></i>\n⇧",
        {
          "c": "#e5dbca",
          "t": "#000000\n\n#0000ff\n\n#f00\n\n\n#0000ff",
          "a": 0,
          "fa": [
            0,
            0,
            0,
            6,
            6
          ]
        },
        "Z\nz\n↷\n\nZ\n\n\n↶",
        {
          "t": "#000000\n\n\n\n#f00\n\n\n#0000ff"
        },
        "X\nx\n\n\nX\n\n\n",
        {
          "t": "#000000\n\n\n\n#f00"
        },
        "M\nm\n\n\nC",
        {
          "t": "#000000\n\n\n\n#f00\n\n\n#0000ff"
        },
        "C\nc\n\n\nV\n\n\n",
        "V\nv\n\n\nB\n\n\n",
        {
          "c": "#00833e",
          "t": "#00000",
          "a": 4,
          "f2": 9,
          "h": 2
        },
        "\n⏎"
      ],
      [
        {
          "x": 2.5,
          "c": "#c4c8c5",
          "t": "#000000\n#0000ff",
          "w": 1.5
        },
        "\n⎈",
        {
          "c": "#857eb1",
          "t": "#000000",
          "f2": 5
        },
        "\n",
        {
          "c": "#45b866"
        },
        "\n⇱",
        {
          "c": "#857eb1",
          "f": 5,
          "w": 1.5
        },
        "☰\n",
        {
          "c": "#c4c8c5",
          "f": 3,
          "f2": 7,
          "w": 1.5
        },
        "\n⎇"
      ],
      [
        {
          "x": 4,
          "c": "#45b866",
          "f2": 5
        },
        "\n⇤",
        "\n⇲",
        "\n⇥",
        {
          "x": 0.25,
          "c": "#e5dbca",
          "a": 7,
          "w": 2.75
        },
        ""
      ],
      [
        {
          "r": -15,
          "y": 0.1800000000000006,
          "x": 14.15,
          "c": "#c7c3b4",
          "a": 4
        },
        "6\n^",
        "7\n&",
        {
          "t": "#000000\n\n\n\n\n\n\n#0000ff"
        },
        "8\n\\\n\n\n\n\n\nɃ",
        {
          "t": "#000000"
        },
        "9\n_",
        "0\n~",
        {
          "c": "#857eb1"
        },
        "\nf(x)"
      ],
      [
        {
          "y": -1.7763568394002505e-15,
          "x": 13.15,
          "c": "#c7c3b4"
        },
        "\n\"",
        {
          "c": "#e5dbca",
          "t": "#000000\n\n\n\n#f00",
          "a": 0,
          "fa": [
            0,
            0,
            5,
            5,
            5
          ]
        },
        "J\nj\n\n\nY",
        "F\nf\n\n\nU",
        "U\nu\n\n\nI",
        "P\np\n\n\nO",
        {
          "c": "#c7c3b4"
        },
        "\n|\n\n\nP",
        {
          "c": "#c4c8c5",
          "t": "#000000",
          "a": 4,
          "w": 1.5
        },
        "⌦\n⌫"
      ],
      [
        {
          "x": 13.15,
          "c": "#c7c3b4",
          "f2": 9
        },
        "\n.",
        {
          "c": "#e5dbca",
          "t": "#000000\n\n\n\n#f00",
          "a": 0,
          "fa": [
            0,
            0,
            9,
            9,
            9
          ]
        },
        "Y\ny\n\n\nH",
        {
          "n": true
        },
        "N\nn\n\n\nJ",
        "E\ne\n\n\nK",
        "O\no\n\n\nL",
        {
          "t": "#000000\n\n\n\n#f00\n#f00",
          "fa": [
            0,
            0,
            9,
            9,
            9,
            9
          ]
        },
        "I\ni\n\n\n;\n:",
        {
          "c": "#c4c8c5",
          "t": "#000000",
          "a": 4,
          "f": 9,
          "w": 1.5
        },
        "→\n←"
      ],
      [
        {
          "x": 13.15,
          "c": "#00833e",
          "f": 5,
          "f2": 9,
          "h": 2
        },
        "\n⏎",
        {
          "c": "#e5dbca",
          "t": "#000000\n\n\n\n#f00",
          "a": 0,
          "f": 3
        },
        "K\nk\n\n\nN",
        "L\nl\n\n\nM",
        {
          "c": "#c7c3b4",
          "t": "#000000\n\n\n\n#f00\n#f00",
          "fa": [
            0,
            5,
            0,
            0,
            5,
            5
          ]
        },
        "\n:\n\n\n,\n<",
        "\n?\n\n\n.\n>",
        "\n;\n\n\n/\n?",
        {
          "c": "#c4c8c5",
          "t": "#000000",
          "a": 4,
          "f2": 6,
          "w": 1.5
        },
        "<i class=\"fa fa-lock\"></i> <i class=\"fa fa-unlock\"></i>\n⇧"
      ],
      [
        {
          "x": 14.15,
          "c": "#909596",
          "f2": 7,
          "w": 1.5
        },
        "\n⎇",
        {
          "c": "#857eb1",
          "f": 5,
          "w": 1.5
        },
        "☰\n",
        {
          "c": "#45b866",
          "f": 3,
          "f2": 6
        },
        "\n↑",
        {
          "c": "#857eb1",
          "f2": 5
        },
        "\n",
        {
          "c": "#c4c8c5",
          "t": "#000000\n#0000ff",
          "f2": 9,
          "w": 1.5
        },
        "\n⎈"
      ],
      [
        {
          "x": 13.13,
          "c": "#e5dbca",
          "t": "#000000",
          "a": 7,
          "w": 2.75
        },
        "",
        {
          "x": 0.2699999999999978,
          "c": "#45b866",
          "a": 4,
          "f2": 6
        },
        "\n←",
        "\n↓",
        "\n→"
      ]
    ]
  }
] as const
