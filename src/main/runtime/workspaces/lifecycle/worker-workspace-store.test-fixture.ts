import { vi } from 'vitest'
import type { RuntimeStore } from '../../construction/runtime-store-contract'

export function createWorkerWorkspaceStore(
  settings: Partial<ReturnType<RuntimeStore['getSettings']>> = {}
): RuntimeStore {
  return {
    getRepos: () => [],
    getRepo: () => undefined,
    addRepo: vi.fn(),
    updateRepo: vi.fn(),
    getAllWorktreeMeta: () => ({}),
    getWorktreeMeta: () => undefined,
    setWorktreeMeta: vi.fn(),
    removeWorktreeMeta: vi.fn(),
    getGitHubCache: vi.fn(),
    getSettings: () => ({
      workspaceDir: '/workspaces',
      nestWorkspaces: false,
      refreshLocalBaseRefOnWorktreeCreate: false,
      branchPrefix: 'none',
      branchPrefixCustom: '',
      ...settings
    })
  }
}
