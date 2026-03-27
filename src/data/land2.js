import doorClosed from "../assets/map-props/door-closed.png";
import gateOpen from "../assets/map-props/gate-open.png";

export const land2Data = {
  id: "land-2",
  title: "Scrooge’s Voyage of Fortune",
  subtitle: "Island 2 – The Island of Next Fortune",
  seasonLabel: "Season March",
  resetText: "Resets in 18d 12h",
  currentST: 12400,
  nextCheckpointST: 15000,
  currentNode: 4,
  totalNodes: 10,

  activeReward: {
    node: 4,
    title: "25 Free Spins",
    description: "Claim this reward after reaching checkpoint 4.",
    cta: "Claim Reward",
    status: "claimable",
  },

  character: {
    currentNodeId: 1,
  },

  mapProps: [
    {
      id: "top-right-door-closed",
      image: doorClosed,
      x: 70,
      y: 39,
      width: 350,
      rotate: 2,
      z: 7,
      opacity: 1,
      transition: "opacity 70ms ease",
    },
    {
      id: "top-right-door-open",
      image: gateOpen,
      x: 70,
      y: 39,
      width: 350,
      rotate: 2,
      z: 8,
      opacity: 0,
      transition: "opacity 70ms ease",
      extraTranslateX: 0,
      extraTranslateY: 0,
      scale: 1,
    },
  ],

  gatePoint: {
    x: 68,
    y: 37,
  },

  routeWaypoints: {
    after9Curve: {
      x: 85,
      y: 64,
    },

    after10StairsLower: {
      x: 65,
      y: 53,
    },

    after10StairsUpper: {
      x: 70,
      y: 43,
    },
  },

  nodes: [
    { id: 1, x: 16, y: 80, label: "11", state: "claimed", reward: "Starter Coins" },
    { id: 2, x: 24, y: 69, label: "12", state: "claimed", reward: "Treasure Chest" },
    { id: 3, x: 34, y: 72, label: "13", state: "claimed", reward: "Mystery Gem" },
    { id: 4, x: 43, y: 63, label: "14", state: "active", reward: "25 Free Spins" },
    { id: 5, x: 52, y: 58, label: "15", state: "locked", reward: "Treasure Chest" },
    { id: 6, x: 60, y: 64, label: "16", state: "locked", reward: "Coin Burst" },
    { id: 7, x: 61, y: 75, label: "17", state: "locked", reward: "Bonus Credits" },
    { id: 8, x: 74, y: 81, label: "18", state: "locked", reward: "Mystery Reward" },
    { id: 9, x: 83, y: 73, label: "19", state: "locked", reward: "Golden Key" },
    { id: 10, x: 76, y: 58, label: "20", state: "locked", reward: "Vault Key" },
  ],
};