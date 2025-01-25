import { uuidv7 } from 'uuidv7';
const core = require('@actions/core');

async function run() {
  try {
    let uuid = uuidv7();
    core.setOutput('uuid', uuid);
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
