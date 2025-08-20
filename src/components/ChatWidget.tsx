import { useEffect } from "react";

declare global {
  interface Window {
    createChat?: (config: { webhookUrl: string }) => void;
  }
}

export const ChatWidget = () => {
  useEffect(() => {
    // Create and load the n8n chat script
    const script = document.createElement('script');
    script.type = 'module';
    script.innerHTML = `
      import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
      
      createChat({
        webhookUrl: 'https://shree131313.app.n8n.cloud/webhook/fca4199e-5294-4b75-8015-c32cccff17fe/chat'
      });
    `;
    
    document.head.appendChild(script);

    // Cleanup function to remove script on unmount
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // Return null since n8n chat creates its own DOM elements
  return null;
};