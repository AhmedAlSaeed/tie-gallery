var e=`export const rulesJson = \`
{
  "format": 2,
  "obligations": ["derives.score", "derives.streak"],
  "scopes": {
    "": {
      "modes": {
        "phase": ["ready", "play", "review"]
      },
      "allowedIn": {},
      "rules": [
        {
          "effect": "hidden",
          "id": "states[0]",
          "target": "answers",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "hidden",
          "id": "states[1]",
          "target": "score",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "hidden",
          "id": "states[2]",
          "target": "streak",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "disabled",
          "id": "states[3]",
          "target": "player",
          "when": {
            "kind": "mode",
            "dimension": "phase",
            "values": ["play"]
          }
        },
        {
          "effect": "hidden",
          "id": "states[4]",
          "target": "answer",
          "when": {
            "kind": "mode",
            "dimension": "phase",
            "values": ["ready", "review"]
          }
        }
      ],
      "fields": {
        "player": {
          "on": {
            "search": "searchPlayers"
          }
        }
      },
      "executable": [
        {
          "id": "derives.score",
          "kind": "derive"
        },
        {
          "id": "derives.streak",
          "kind": "derive"
        }
      ]
    }
  }
}
\`;
`;export{e as default};