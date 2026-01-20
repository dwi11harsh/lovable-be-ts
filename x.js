import { Sandbox } from "@e2b/code-interpreter";

const sbx = await Sandbox.connect("itt4acd16a1gqhcu81wlw", {
  apiKey: process.env('E2BKEY'),
});

sbx.commands.run("npm install", { cwd: "/home/user" });
