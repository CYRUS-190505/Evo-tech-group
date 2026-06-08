document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!burger || !mobileMenu) return;

  burger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    burger.classList.toggle("active");
  });

  // Fermer le menu mobile après un clic sur un lien
  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      burger.classList.remove("active");
    });
  });
  
  // Fermer le menu en appuyant sur Échap
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      burger.classList.remove("active");
    }
  });
  
  // Prefill order form from URL params when on commande page
  try {
    const commandeForm = document.getElementById('commandeForm');
    if (commandeForm) {
      const params = new URLSearchParams(window.location.search);
      const p = params.get('product');
      const price = params.get('price');

      const select = document.getElementById('commandeProduit');
      const prixInput = document.getElementById('commandePrix');

      if (p && select) {
        const decoded = decodeURIComponent(p);
        // Try to match an existing option
        let matched = false;
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].text.toLowerCase().includes(decoded.toLowerCase())) {
            select.selectedIndex = i;
            matched = true;
            break;
          }
        }
        if (!matched) {
          const opt = document.createElement('option');
          opt.text = decoded;
          opt.selected = true;
          select.add(opt);
        }
      }

      if (price && prixInput) {
        prixInput.value = decodeURIComponent(price);
      }

      // Handle form submission -> build WhatsApp message
      commandeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const product = document.getElementById('commandeProduit').value || document.getElementById('commandeProduit').selectedOptions[0].text;
        const priceText = document.getElementById('commandePrix').value || '';
        const name = document.getElementById('commandeNom').value.trim();
        const qty = document.getElementById('commandeQuantite').value;
        const phone = document.getElementById('commandeTel').value.trim();
        const address = document.getElementById('commandeAdresse').value.trim();
        const notes = document.getElementById('commandeNotes').value.trim();

        if (!product || !name || !phone || !address || !qty) {
          alert('Veuillez remplir les champs obligatoires : produit, nom, téléphone, adresse, quantité.');
          return;
        }

        const messageLines = [
          'Bonjour, je souhaite passer une commande :',
          `- Produit : ${product}` + (priceText ? ` (${priceText})` : ''),
          `- Quantité : ${qty}`,
          `- Nom : ${name}`,
          `- Téléphone : ${phone}`,
          `- Adresse : ${address}`,
        ];
        if (notes) messageLines.push(`- Commentaires : ${notes}`);

        const fullMessage = messageLines.join('\n');
        const encoded = encodeURIComponent(fullMessage);
        const waNumber = '2250778760592';
        const waUrl = `https://wa.me/${waNumber}?text=${encoded}`;

        // Show a short success state then open WhatsApp
        const success = document.getElementById('successMessage');
        if (success) {
          success.style.display = 'block';
        }
        window.open(waUrl, '_blank');
      });
    }
  } catch (err) {
    console.warn('Order prefill/handler error', err);
  }

  // Contact form -> WhatsApp
  try {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const msg = document.getElementById('contactMessage').value.trim();
        if (!name || !phone || !msg) {
          alert('Veuillez remplir tous les champs du formulaire.');
          return;
        }
        const lines = [
          'Bonjour, j\'ai une demande via le formulaire de contact :',
          `- Nom : ${name}`,
          `- Téléphone : ${phone}`,
          `- Message : ${msg}`,
        ];
        const url = `https://wa.me/2250778760592?text=${encodeURIComponent(lines.join('\n'))}`;
        const success = document.getElementById('contactSuccess');
        if (success) success.style.display = 'block';
        window.open(url, '_blank');
      });
    }
  } catch (err) {
    console.warn('Contact form handler error', err);
  }

  // FAQ toggle
  try {
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const ans = btn.nextElementSibling;
        if (!ans) return;
        ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
        btn.classList.toggle('open');
      });
    });
  } catch (err) {
    // ignore
  }
});
