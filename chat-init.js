import { createChat } from "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js";
      createChat({

        target: "#n8n-chat",

        webhookUrl:

          "https://workable-sunbeam-trivially.ngrok-free.app/webhook/luungbali-production-ready-2025/chat",


        headerConfig: {

          title: "CS Luung Bali Stone",
          subtitle: "Online",
          showTitle: true,
          showSubtitle: true,
          showCloseButton: false, 

        },

        showWelcomeScreen: false,
        mode: "window",
        initialMessages: [

          "Om Swastiastu 🙏, Ada yang bisa saya bantu terkait produk ukiran batu kami?",

        ],

        i18n: {

          en: {

            inputPlaceholder: "Ketik pesan...",

          },

        },

      });



      const observer = new MutationObserver((mutations, obs) => {

        const toggleButton = document.querySelector(".chat-window-toggle");

        const chatWindow = document.querySelector(".chat-window");



        if (toggleButton) {

  

          const updateIconState = () => {

            if (

              chatWindow &&

              chatWindow.style.display !== "none" &&

              getComputedStyle(chatWindow).display !== "none"

            ) {

              // Chat terbuka - tampilkan icon close (bawaan N8N)

              toggleButton.classList.add("is-open");

            } else {

              // Chat tertutup - tampilkan icon customer service

              toggleButton.classList.remove("is-open");

            }

          };



        

          updateIconState();


          const chatObserver = new MutationObserver(() => {

            setTimeout(updateIconState, 50);

          });



          if (chatWindow) {

            chatObserver.observe(chatWindow, {

              attributes: true,

              attributeFilter: ["style", "class"],

            });

          }

          const wrapper = document.querySelector(".chat-window-wrapper");

          if (wrapper) {

            chatObserver.observe(wrapper, {

              childList: true,

              subtree: true,

              attributes: true,

              attributeFilter: ["style", "class"],

            });

          }



          obs.disconnect();

        }

      });


      observer.observe(document.body, {

        childList: true,

        subtree: true,

      });
