// api/ranks.js
module.exports = (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const ranks = [
    // Ownership (non-XP)
    { id: "000", tier: "OWNERSHIP", name: "The Founder", xp: null },
    { id: "000B", tier: "OWNERSHIP", name: "Vice Founder", xp: null },

    // High Command (non-XP / nomination)
    { id: "001", tier: "HICOM", name: "The Overseer", xp: null },
    { id: "002", tier: "HICOM", name: "Overwatch Command", xp: null },
    { id: "003", tier: "HICOM", name: "Council of Insurgency", xp: null },
    { id: "004", tier: "HICOM", name: "High Council Members", xp: null },
    { id: "005", tier: "HICOM", name: "Right Hand of Council", xp: null },

    // Administration (non-XP / trial)
    { id: "006", tier: "ADMIN", name: "Insurgency Board Manager", xp: null },
    { id: "007", tier: "ADMIN", name: "Insurgency Directore", xp: null },
    { id: "008", tier: "ADMIN", name: "Insurgency Head Inquisitor", xp: null },
    { id: "009", tier: "ADMIN", name: "Insurgency Inquisitor", xp: null },
    { id: "010", tier: "ADMIN", name: "Chief of Operations", xp: null },
    { id: "011", tier: "ADMIN", name: "Insurgency Executive", xp: null },
    { id: "012", tier: "ADMIN", name: "Secretary General", xp: null },

    // Command Cells (non-XP)
    { id: "013", tier: "COMMAND", name: "Alpha [Cell] Command", xp: null },
    { id: "014", tier: "COMMAND", name: "Beta [Cell] Command", xp: null },
    { id: "015", tier: "COMMAND", name: "Echo [Cell] Command", xp: null },
    { id: "016", tier: "COMMAND", name: "Delta [Cell] Command", xp: null },

    // High Rank (XP + trial)
    { id: "017", tier: "HIGH", name: "Head Commander", xp: 890 },
    { id: "018", tier: "HIGH", name: "Elite Commander", xp: 500 },
    { id: "019", tier: "HIGH", name: "Senior Commander", xp: 380 },
    { id: "020", tier: "HIGH", name: "Insurgency Commander", xp: 240 },
    { id: "021", tier: "HIGH", name: "Lieutenant Commander", xp: 135 },
    { id: "022", tier: "HIGH", name: "Trial Commander", xp: null }, // trial phase

    // Middle Rank (XP)
    { id: "023", tier: "MIDDLE", name: "Chief Officer", xp: 2345 },
    { id: "024", tier: "MIDDLE", name: "High Officer I", xp: 2010 },
    { id: "025", tier: "MIDDLE", name: "High Officer II", xp: 1780 },
    { id: "026", tier: "MIDDLE", name: "High Officer III", xp: 1560 },

    // Low Rank (XP)
    { id: "027", tier: "LOW", name: "Operator in Command", xp: 1230 },
    { id: "028", tier: "LOW", name: "Deputy Operator Head", xp: 1020 },
    { id: "029", tier: "LOW", name: "High Operator", xp: 770 },
    { id: "030", tier: "LOW", name: "Elite Operator", xp: 450 },
    { id: "031", tier: "LOW", name: "Senior Operator", xp: 380 },
    { id: "032", tier: "LOW", name: "First Operator", xp: 330 },
    { id: "033", tier: "LOW", name: "Second Operator", xp: 215 },
    { id: "034", tier: "LOW", name: "Third Operator", xp: 175 },
    { id: "035", tier: "LOW", name: "Fourth Operator", xp: 90 },
    { id: "036", tier: "LOW", name: "Fifth Operator", xp: 35 },
    { id: "037", tier: "LOW", name: "Trainee Operator", xp: null } // tryout/application
  ];

  res.setHeader("Content-Type", "application/json");
  return res.status(200).json(ranks);
};
