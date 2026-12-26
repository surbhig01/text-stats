#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { stats } from "./index.js";

const file = process.argv[2];
const text = file ? readFileSync(file, "utf8") : readFileSync(0, "utf8");
console.log(JSON.stringify(stats(text), null, 2));
