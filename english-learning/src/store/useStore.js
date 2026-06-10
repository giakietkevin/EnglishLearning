import { create } from 'zustand'
import { saveData, loadData } from '../utils/storage'

const initialState = {
  words: [],
  settings: {
    theme: 'dark',
    language: 'en-US',
    speechRate: 0.9,
  },
}

export const useStore = create((set, get) => ({
  ...initialState,

  // ===== WORDS =====
  addWord: (word) => {
    set((state) => {
      const newWords = [
        ...state.words,
        {
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          ...word,
        },
      ]
      saveData({ words: newWords, settings: state.settings })
      return { words: newWords }
    })
  },

  updateWord: (id, updates) => {
    set((state) => {
      const newWords = state.words.map((w) =>
        w.id === id ? { ...w, ...updates } : w
      )
      saveData({ words: newWords, settings: state.settings })
      return { words: newWords }
    })
  },

  deleteWord: (id) => {
    set((state) => {
      const newWords = state.words.filter((w) => w.id !== id)
      saveData({ words: newWords, settings: state.settings })
      return { words: newWords }
    })
  },

  getWordsByCategory: (category) => {
    return get().words.filter((w) => w.category === category)
  },

  // ===== SETTINGS =====
  updateSettings: (settings) => {
    set((state) => {
      const newSettings = { ...state.settings, ...settings }
      saveData({ words: state.words, settings: newSettings })
      return { settings: newSettings }
    })
  },

  // ===== PERSISTENCE =====
  loadFromStorage: () => {
    const data = loadData()
    if (data) {
      set(data)
    }
  },

  importData: (data) => {
    set(data)
    saveData(data)
  },

  exportData: () => {
    const state = get()
    return {
      words: state.words,
      settings: state.settings,
    }
  },
}))
