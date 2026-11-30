# Portfolio rebuild prototype

The placeholder homepage and case study use React Router framework mode, Vite, strict TypeScript and CSS Modules.

## Local development

From the rebuild worktree, run `nvm install` to install the version in `.nvmrc` if needed, then `nvm use` to select it for the current shell. Run `npm ci` and `npm run dev`, then open http://localhost:5173.

If Homebrew's npm prefix interferes with NVM, run the following from the rebuild worktree. The subshell uses the pinned NVM installation and isolates npm configuration for these commands.

```sh
(
  unset PREFIX NPM_CONFIG_PREFIX npm_config_prefix
  export npm_config_userconfig=/dev/null
  export npm_config_globalconfig=/dev/null/unused
  export PATH="${NVM_DIR:-$HOME/.nvm}/versions/node/v$(cat .nvmrc)/bin:$PATH"
  hash -r
  command -v node npm
  node --version
  npm --version
  npm ci && npm run dev
)
```

The two npm config paths must be distinct. Both binaries should resolve from the same NVM version directory. For checks in this environment, run the commands below inside that same subshell in place of `npm ci && npm run dev`.

## Checks and static preview

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run preview
```

The preview serves `build/client` with Python 3 on http://127.0.0.1:4173. Open `/` and `/projects/example-project/` directly to check the generated HTML.

## Static hosting

React Router prerenders both routes into `build/client` and disables runtime server rendering. That directory is the intended GitHub Pages artifact for the root custom domain. No SPA fallback is needed for these URLs. A preview under a GitHub repository subpath would need a matching Vite base and React Router basename.
