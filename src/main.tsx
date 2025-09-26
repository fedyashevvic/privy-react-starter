import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import { PrivyProvider } from "@privy-io/react-auth";
import { createConfig, WagmiProvider, http } from 'wagmi';
import { walletConnect } from 'wagmi/connectors';
import { base, baseSepolia } from "viem/chains";

const wagmiConfig = createConfig({
  chains: [base, baseSepolia],
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
  },
  connectors: [
    walletConnect({
      projectId: import.meta.env.VITE_WALLET_CONNECT_PROJECT_ID,
      showQrModal: true,
    }),
  ],
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WagmiProvider config={wagmiConfig} reconnectOnMount={true}>
      <PrivyProvider
              appId={import.meta.env.VITE_PRIVY_APP_ID}
              config={{
                appearance: {
                  theme: 'light',
                  accentColor: '#676FFF',
                  logo: '/images/logo.svg',
                },
                loginMethodsAndOrder: {
                  primary: ['email', 'coinbase_wallet', 'google', 'metamask', 'rabby_wallet', 'twitter', 'discord', 'rainbow', 'wallet_connect'],
                },
                embeddedWallets: {
                  // requireUserPasswordOnCreate: true,
                  ethereum: {
                    createOnLogin: 'all-users',
                  },
                },
              }}
            >
      <App />
    </PrivyProvider>
    </WagmiProvider>
  </StrictMode>
);
