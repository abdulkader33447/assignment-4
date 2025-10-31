function cashOut(money) {
  if (typeof money !== "number") {
    return "Invalid";
  } else if (money < 0) {
    return "Invalid";
  }
  const charge = 1.75;
  const taka = money * charge;
  const totalCharge = taka / 100;
  return totalCharge;
}

function validEmail(email) {
  if (typeof email !== "string") {
    return "Invalid";
  }
  const innerLetter = email.includes("@");
  const firstLetter = email.charAt(0);
  if ([".", "@", "_", "-", "+"].includes(firstLetter)) {
    return false;
  } else if (!innerLetter) {
    return false;
  } else if (!email.endsWith(".com")) {
    return false;
  } else if (email.includes(" ")) {
    return false;
  }
  return true;
}

function electionResult(votes) {
  let mangoSum = 0;
  let bananaSum = 0;
  if (Array.isArray(votes)) {
  } else {
    return "Invalid";
  }
  for (let x = 0; x < votes.length; x++) {
    if (votes[x] === "mango") {
      mangoSum++;
    } else if (votes[x] === "banana") {
      bananaSum++;
    }
  }
  if (mangoSum > bananaSum) {
    return "Mango";
  } else if (bananaSum > mangoSum) {
    return "Banana";
  } else {
    return "Draw";
  }
}

function isBestFriend(f1, f2) {
  if (typeof f1 !== "object" || typeof f2 !== "object") {
    return "Invalid";
  } else if (f1.roll === f2.bestFriend && f2.roll === f1.bestFriend) {
    return true;
  } else {
    return false;
  }
}

function calculateWatchTime(times) {
  let sum = 0;
  for (const time of times) {
    sum = sum + time;
    if (typeof time !== "number") {
      return "Invalid";
    }
  }
  const hour = Math.floor(sum / 3600);
  const minute = Math.floor(sum / 60) % 60;
  const second = sum % 60;
  return { hour, minute, second };
}
