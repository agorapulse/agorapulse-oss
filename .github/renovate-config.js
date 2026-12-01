module.exports = {
  branchPrefix: "renovate/",
  username: "agorapulse-renovate[bot]",
  onboarding: false,
  platform: "github",
  forkProcessing: "disabled",
  token: process.env.RENOVATE_GITHUB_TOKEN,
  // Release notes in every Renovate PR body. `force` is a self-hosted (global-only) option that Renovate merges
  // over the repository config and its packageRules, so a repo-owned .renovaterc.json or a legacy preset cannot
  // turn the notes off (fetchChangeLogs "off", or the invalid "on" some old presets carry).
  force: {
    fetchChangeLogs: "pr",
  },
  // dryRun: "full",
  repositories: ["agorapulse/agorapulse-oss"],
  baseBranchPatterns: ["master"],
  hostRules: [],
};
