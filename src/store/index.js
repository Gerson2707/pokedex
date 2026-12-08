import { configureStore } from '@reduxjs/toolkit'
import trainer from './states/trainer.slice'

const trainerKey = 'pokedex.trainer'

function restoreTrainer() {
  try {
    const saved = sessionStorage.getItem(trainerKey)?.trim() ?? ''
    return saved.length >= 3 ? saved : ''
  } catch {
    return ''
  }
}

const store = configureStore({
  reducer: { trainer },
  preloadedState: { trainer: restoreTrainer() },
})

store.subscribe(() => {
  const { trainer: name } = store.getState()
  try {
    if (name.length >= 3) sessionStorage.setItem(trainerKey, name)
    else sessionStorage.removeItem(trainerKey)
  } catch {
    // Redux still keeps the trainer during in-app navigation.
  }
})

export default store
