var e=`export const rulesJson = \`{
  "format": 2,
  "obligations": [],
  "scopes": {
    "": {
      "modes": { "phase": ["ready", "play", "review"] },
      "allowedIn": {},
      "rules": [
        {
          "id": "seed-hidden",
          "effect": "hidden",
          "target": "seed",
          "when": { "kind": "all", "of": [] }
        },
        {
          "id": "answers-hidden",
          "effect": "hidden",
          "target": "answers",
          "when": { "kind": "all", "of": [] }
        },
        {
          "id": "player-locked",
          "effect": "disabled",
          "target": "player",
          "when": { "kind": "mode", "dimension": "phase", "values": ["play"] }
        },
        {
          "id": "answer-locked",
          "effect": "disabled",
          "target": "answer",
          "when": { "kind": "mode", "dimension": "phase", "values": ["ready", "review"] }
        }
      ],
      "executable": []
    }
  }
}\`;
`;export{e as default};