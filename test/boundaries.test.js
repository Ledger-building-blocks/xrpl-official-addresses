import assert from "node:assert/strict";
import { parseTomlAccounts } from "../blocks/official-addresses.js";
assert.deepEqual(parseTomlAccounts("# empty"), []);
const text = Array.from({length:1000}, (_,i) => '[[ACCOUNTS]]\r\naddress="sample' + i + '"').join("\r\n");
assert.deepEqual(parseTomlAccounts(text).map(r => r.address), Array.from({length:1000}, (_,i) => "sample" + i));
