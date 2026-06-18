let currentAmount = 0;
let targetAmount = 25;
let startAmount = 0;
let totalHearts = 25;

let filledHeartUrl = '';
let emptyHeartUrl = '';
let useEmptyImage = false;
let autoAdvanceGoal = true;
let goalStep = 25;

window.addEventListener('onWidgetLoad', function (obj) {
  const fieldData = obj.detail.fieldData || {};
  const sessionData = obj.detail.session?.data || {};

  applyFieldData(fieldData);

  const followerTotal = getFollowerTotal(sessionData);

  currentAmount = Number.isFinite(followerTotal) ? followerTotal : startAmount;

  if (autoAdvanceGoal) {
    targetAmount = getNextGoal(currentAmount, goalStep);
  }

  renderGoal();
});

window.addEventListener('onEventReceived', function (obj) {
  const listener = obj.detail.listener;

  if (listener === 'follower-latest') {
    currentAmount += 1;

    if (autoAdvanceGoal && currentAmount >= targetAmount) {
      targetAmount = getNextGoal(currentAmount, goalStep);
    }

    renderGoal();
  }
});

window.addEventListener('onSessionUpdate', function (obj) {
  const sessionData = obj.detail.session || {};
  const followerTotal = getFollowerTotal(sessionData);

  if (Number.isFinite(followerTotal)) {
    currentAmount = followerTotal;

    if (autoAdvanceGoal) {
      targetAmount = getNextGoal(currentAmount, goalStep);
    }

    renderGoal();
  }
});

function applyFieldData(fields) {
  totalHearts = parseInt(fields.totalHearts || 25, 10);
  startAmount = parseInt(fields.startAmount || 0, 10);
  targetAmount = parseInt(fields.targetAmount || 25, 10);
  goalStep = parseInt(fields.goalStep || 25, 10);

  filledHeartUrl = fields.filledHeartUrl || '';
  emptyHeartUrl = fields.emptyHeartUrl || '';

  useEmptyImage = String(fields.useEmptyImage || 'false') === 'true';
  autoAdvanceGoal = String(fields.autoAdvanceGoal || 'true') === 'true';

  const title = fields.goalTitle || 'Follower Goal';
  document.getElementById('goal-title').textContent = title;
}

function getFollowerTotal(data) {
  const possibleValues = [
    data?.['follower-total']?.count,
    data?.['follower-total']?.amount,
    data?.['follower-count']?.count,
    data?.['followers']?.count
  ];

  for (const value of possibleValues) {
    const numberValue = parseInt(value, 10);
    if (Number.isFinite(numberValue)) {
      return numberValue;
    }
  }

  return NaN;
}

function getNextGoal(current, step) {
  const safeStep = Math.max(parseInt(step, 10) || 25, 1);
  return Math.ceil((current + 1) / safeStep) * safeStep;
}

function renderGoal() {
  const heartBar = document.getElementById('heart-bar');
  const currentEl = document.getElementById('current-amount');
  const targetEl = document.getElementById('target-amount');

  currentEl.textContent = currentAmount;
  targetEl.textContent = targetAmount;

  heartBar.innerHTML = '';

  const progressInGoal = getGoalProgress(currentAmount, targetAmount, goalStep);
  const filledHearts = Math.max(
    0,
    Math.min(totalHearts, Math.floor(progressInGoal * totalHearts))
  );

  for (let i = 0; i < totalHearts; i++) {
    const slot = document.createElement('div');
    slot.className = 'heart-slot';

    if (i < filledHearts) {
      const heart = document.createElement('img');
      heart.className = 'heart-image';
      heart.src = filledHeartUrl;
      slot.appendChild(heart);
    } else {
      if (useEmptyImage && emptyHeartUrl) {
        const heart = document.createElement('img');
        heart.className = 'heart-empty random-heart-pulse';
        heart.src = emptyHeartUrl;

        setRandomAnimation(heart);

        slot.appendChild(heart);
      } else {
        const heart = document.createElement('span');
        heart.className = 'heart-text-empty random-heart-pulse';
        heart.textContent = '♡';

        setRandomAnimation(heart);

        slot.appendChild(heart);
      }
    }

    heartBar.appendChild(slot);
  }
}

function setRandomAnimation(element) {
  const duration = randomBetween(1.4, 3.8);
  const delay = randomBetween(0, 3.5);

  element.style.animationDuration = `${duration}s`;
  element.style.animationDelay = `${delay}s`;
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function getGoalProgress(current, target, step) {
  if (autoAdvanceGoal) {
    const previousGoal = target - step;
    const progress = (current - previousGoal) / step;
    return Math.max(0, Math.min(progress, 1));
  }

  const progress = current / target;
  return Math.max(0, Math.min(progress, 1));
}