import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { AuthProvider } from "./context/AuthProvider";
import { ToastProvider } from "./context/ToastProvider.jsx";
import { CompareProvider } from "./context/CompareProvider";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <StrictMode>
      <AuthProvider>
        <ToastProvider>
          <CompareProvider>
            <FavoritesProvider>
              <App />
            </FavoritesProvider>
          </CompareProvider>
        </ToastProvider>
      </AuthProvider>
    </StrictMode>
  </QueryClientProvider>,
);
