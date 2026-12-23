var e=`export const rulesJson = \`{
  "format": 2,
  "obligations": [
    "actions.finish",
    "derives.game",
    "edits[0]",
    "props[0]"
  ],
  "scopes": {
    "": {
      "modes": {
        "phase": [
          "ready",
          "play",
          "review"
        ]
      },
      "allowedIn": {},
      "rules": [
        {
          "effect": "hidden",
          "id": "states[0]",
          "target": "seed",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "hidden",
          "id": "states[1]",
          "target": "answers",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "disabled",
          "id": "states[2]",
          "target": "player",
          "when": {
            "kind": "mode",
            "dimension": "phase",
            "values": [
              "play"
            ]
          }
        },
        {
          "effect": "disabled",
          "id": "states[3]",
          "target": "answer",
          "when": {
            "kind": "mode",
            "dimension": "phase",
            "values": [
              "ready",
              "review"
            ]
          }
        },
        {
          "effect": "onEdit",
          "id": "edits[0]",
          "source": "answer",
          "handler": {
            "kind": "opaque",
            "reason": "function-body",
            "code": true,
            "id": "edits[0].handler"
          }
        },
        {
          "effect": "prop",
          "id": "props[0]",
          "target": "answer",
          "name": "options",
          "value": {
            "kind": "opaque",
            "reason": "function-body",
            "code": true,
            "id": "props[0].value"
          }
        }
      ],
      "executable": [
        {
          "id": "actions.finish",
          "kind": "action"
        },
        {
          "id": "derives.game",
          "kind": "derive"
        }
      ]
    }
  }
}\`;
`;export{e as default};