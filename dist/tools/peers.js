import { z } from 'zod';
export function registerPeerTools(server, agent) {
    server.tool('peer_list', 'List all known peers with their online status', {}, async () => {
        const peers = agent.listPeers();
        return {
            content: [{
                    type: 'text',
                    text: JSON.stringify({
                        peers: peers.map(p => ({
                            publicKey: p.publicKey,
                            fingerprint: p.fingerprint,
                            displayName: p.displayName,
                            online: p.online,
                            lastSeen: p.lastSeen,
                            trusted: p.trusted,
                        })),
                    }),
                }],
        };
    });
    server.tool('peer_trust', 'Mark a peer as trusted', {
        peerPublicKey: z.string().describe('Public key of the peer to trust'),
    }, async ({ peerPublicKey }) => {
        agent.trustPeer(peerPublicKey);
        return {
            content: [{ type: 'text', text: JSON.stringify({ trusted: true }) }],
        };
    });
}
//# sourceMappingURL=peers.js.map