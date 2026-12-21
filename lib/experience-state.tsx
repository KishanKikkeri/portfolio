"use client";

import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

/**
 * Centralized experience state (brief section 27) so that unrelated
 * components never independently drive global animation/transition state.
 *
 * Phase 1 only wires the provider and reducer — nothing yet reads `phase`
 * to gate rendering (no loading screen, no camera transitions). Those
 * consumers arrive in Phase 2 (Cinematic Engine) and Phase 3 (3D World).
 */
export type ExperiencePhase =
  | "loading"
  | "intro"
  | "home"
  | "project"
  | "transition"
  | "menu";

interface ExperienceState {
  phase: ExperiencePhase;
  /** Slug of the project currently focused, only meaningful when phase === "project" */
  activeProjectSlug: string | null;
}

type ExperienceAction =
  | { type: "SET_PHASE"; phase: ExperiencePhase }
  | { type: "ENTER_PROJECT"; slug: string }
  | { type: "EXIT_PROJECT" }
  | { type: "TOGGLE_MENU" };

const initialState: ExperienceState = {
  phase: "loading",
  activeProjectSlug: null,
};

function experienceReducer(
  state: ExperienceState,
  action: ExperienceAction,
): ExperienceState {
  switch (action.type) {
    case "SET_PHASE":
      return { ...state, phase: action.phase };
    case "ENTER_PROJECT":
      return { ...state, phase: "project", activeProjectSlug: action.slug };
    case "EXIT_PROJECT":
      return { ...state, phase: "home", activeProjectSlug: null };
    case "TOGGLE_MENU":
      return {
        ...state,
        phase: state.phase === "menu" ? "home" : "menu",
      };
    default:
      return state;
  }
}

interface ExperienceContextValue {
  state: ExperienceState;
  dispatch: Dispatch<ExperienceAction>;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(experienceReducer, initialState);
  return (
    <ExperienceContext.Provider value={{ state, dispatch }}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used within an ExperienceProvider");
  }
  return ctx;
}
