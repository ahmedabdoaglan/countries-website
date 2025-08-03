"use client";

import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "../store";
import { initializeLocale } from "../store/localeSlice";

interface ReduxProviderProps {
  children: React.ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  useEffect(() => {
    // Initialize locale from localStorage on mount
    store.dispatch(initializeLocale());
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
