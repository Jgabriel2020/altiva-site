/* @ds-bundle: {"format":4,"namespace":"Altiva","components":[{"name":"Section"},{"name":"SiteHeader"},{"name":"SectionHeading"},{"name":"Button"},{"name":"Statement"},{"name":"ServiceCard"},{"name":"FeatureList"},{"name":"ProcessSteps"},{"name":"Checklist"},{"name":"Pattern"},{"name":"ContactForm"},{"name":"SiteFooter"},{"name":"Logo"}]} */
(function () {
  var R = window.React, h = R.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }

  var LOGOS = {
    "horizontal": { navy: "718fdc684a70b60d0956f424c3dd688c", cream: "f74452d9b7c9826e1e0ce2057919735e", white: "c23dcb8dad8b76601c09493836e605bc", gold: "6897c6bc1f13d6896b77ed3052bfa2c1", ratio: 1200 / 308 },
    "horizontal-autonomia": { navy: "dde2043f0938f0b7560a8ca543bb24a3", cream: "d1c4cee8b18ea7b76771029a14ed3de7", white: "18253c4b57e5cd31eb0b3fc8095e3d51", gold: "8e2f7bc414968c06b4078bfb0188168a", ratio: 1200 / 308 },
    "vertical": { navy: "2def81964ab797503cbb32f52310fcfc", cream: "9f59ff730c94902ca72fd00a32353b87", white: "c839ed5152ea8d398bdd4e88023e4621", gold: "a6239c2bb5037569fd3dfc89101c4268", ratio: 800 / 735 },
    "wordmark": { navy: "5f9a9d3e2526e22b48c04133c86c0ebe", cream: "1ba8b5221d11a0d5319f7b114a105ac5", white: "0283c82b6c1ab007f8d92ce38a8454f2", gold: "166277b96ffe4e960c5972135c553d99", ratio: 1200 / 287 },
    "simbolo": { navy: "598b9ea200e848fc49c83bfb46440a6b", cream: "3c2105065ad7a87f395adbf208ba7a27", white: "2669fa6269ab10847441248a8c9b06eb", gold: "f29f28366ee78c6aa2818b3352f928c9", ratio: 1 }
  };
  function logoUrl(variant, tone) {
    var v = LOGOS[variant] || LOGOS.horizontal;
    return "/_blob/" + (v[tone] || v.navy);
  }

  function Logo(p) {
    var variant = p.variant || "horizontal", tone = p.tone || "navy", height = p.height || 36;
    var v = LOGOS[variant] || LOGOS.horizontal;
    return h("img", {
      className: cx("al-logo", p.className),
      src: p.src || logoUrl(variant, tone),
      alt: p.alt != null ? p.alt : "Altiva",
      height: height,
      width: Math.round(height * v.ratio),
      style: { height: height, width: "auto" }
    });
  }

  function Section(p) {
    var tone = p.tone || "light";
    var attrs = { className: cx("al-section", "al-section--" + tone, p.spacious && "al-section--spacious", p.className), id: p.id };
    if (tone === "dark") attrs["data-theme"] = "dark";
    if (tone === "slate") attrs["data-theme"] = "dark";
    return h(p.as || "section", attrs, h("div", { className: cx("al-container", p.narrow && "al-container--narrow") }, p.children));
  }

  function Button(p) {
    var variant = p.variant || "primary";
    var rest = {};
    for (var k in p) if (k !== "variant" && k !== "children" && k !== "className" && k !== "arrow") rest[k] = p[k];
    rest.className = cx("al-btn", "al-btn--" + variant, p.className);
    var showArrow = p.arrow != null ? p.arrow : variant === "link";
    var kids = [p.children];
    if (showArrow) kids.push(h("span", { className: "al-btn__arrow", "aria-hidden": "true", key: "a" }, "→"));
    return h(p.href ? "a" : "button", rest, kids);
  }

  function SectionHeading(p) {
    var Tag = p.as || "h2";
    return h("header", { className: cx("al-heading", p.align === "center" && "al-heading--center", p.className) },
      p.eyebrow ? h("p", { className: "eyebrow" }, p.eyebrow) : null,
      h(Tag, { className: cx("al-heading__title", (p.size || Tag)) }, p.title),
      p.lead ? h("p", { className: "lead al-heading__lead" }, p.lead) : null
    );
  }

  function Statement(p) {
    return h("figure", { className: cx("statement", p.align === "center" && "al-statement--center", p.className) },
      h("span", { className: "al-statement__mark", "aria-hidden": "true" }),
      h("blockquote", { className: "al-statement__text" }, p.children),
      p.cite ? h("figcaption", { className: "al-statement__cite" }, p.cite) : null
    );
  }

  function ServiceCard(p) {
    return h("article", { className: cx("al-service", p.className) },
      p.number ? h("span", { className: "numeral al-service__num" }, p.number) : null,
      h("h3", { className: "h3 al-service__title" }, p.title),
      p.summary ? h("p", { className: "lead al-service__summary" }, p.summary) : null,
      p.children ? h("div", { className: "body al-service__body" }, p.children) : null,
      p.href ? h(Button, { variant: "link", href: p.href }, p.linkLabel || "Conheça o serviço") : null
    );
  }

  function FeatureList(p) {
    var items = p.items || [];
    return h("div", { className: cx("al-features", "al-features--" + (p.columns || 2), p.className) },
      items.map(function (it, i) {
        return h("div", { className: "al-feature", key: i },
          h("h4", { className: "h4 al-feature__title" }, it.title),
          h("p", { className: "body al-feature__text" }, it.text));
      }));
  }

  function ProcessSteps(p) {
    var steps = p.steps || [];
    return h("ol", { className: cx("al-steps", p.className) },
      steps.map(function (s, i) {
        return h("li", { className: "al-step", key: i },
          h("span", { className: "numeral al-step__num" }, s.number || (i + 1 < 10 ? "0" + (i + 1) : String(i + 1))),
          h("h4", { className: "h4 al-step__title" }, s.title),
          h("p", { className: "small al-step__text" }, s.text));
      }));
  }

  function Checklist(p) {
    var items = p.items || [];
    return h("ul", { className: cx("al-checklist", p.columns === 2 && "al-checklist--2", p.className) },
      items.map(function (t, i) { return h("li", { key: i, className: "body" }, t); }));
  }

  function Pattern(p) {
    var tone = p.tone || "light";
    var mark = tone === "dark" ? logoUrl("simbolo", p.ink === "gold" ? "gold" : "cream") : logoUrl("simbolo", "navy");
    var size = p.size || 120;
    var style = { "--al-pattern-img": "url(" + mark + ")", "--al-pattern-size": size + "px", "--al-pattern-opacity": p.opacity != null ? p.opacity : (tone === "dark" ? 0.14 : 0.1) };
    var attrs = { className: cx("al-pattern", "al-pattern--" + tone, p.className), style: style };
    attrs["data-theme"] = tone === "dark" ? "dark" : "light";
    return h("div", attrs, h("div", { className: "al-pattern__content" }, p.children));
  }

  function Field(p) {
    var id = "al-f-" + p.name;
    var control = p.type === "textarea"
      ? h("textarea", { id: id, name: p.name, rows: 4, className: "al-input", required: p.required, placeholder: p.placeholder })
      : p.type === "select"
        ? h("select", { id: id, name: p.name, className: "al-input", required: p.required, defaultValue: "" },
            [h("option", { value: "", disabled: true, key: "_" }, "Selecione")].concat((p.options || []).map(function (o) { return h("option", { key: o, value: o }, o); })))
        : h("input", { id: id, name: p.name, type: p.type || "text", className: "al-input", required: p.required, placeholder: p.placeholder, autoComplete: p.autoComplete });
    return h("div", { className: cx("al-field", p.wide && "al-field--wide") },
      h("label", { htmlFor: id, className: "label" }, p.label),
      control);
  }

  function ContactForm(p) {
    var st = R.useState(false), sent = st[0], setSent = st[1];
    var interests = p.interests || ["Facilitador Escolar", "Facilitador de Autonomia", "Parceria com escola", "Outro assunto"];
    function submit(e) {
      e.preventDefault();
      var data = {}; new FormData(e.target).forEach(function (v, k) { data[k] = v; });
      if (p.onSubmit) p.onSubmit(data);
      setSent(true);
    }
    if (sent) return h("div", { className: "al-form al-form--sent", role: "status" },
      h("p", { className: "eyebrow" }, "Mensagem recebida"),
      h("p", { className: "h4" }, p.successTitle || "OBRIGADO PELA CONFIANÇA."),
      h("p", { className: "body" }, p.successText || "Nossa equipe entrará em contato para compreender o contexto e apresentar as possibilidades de acompanhamento."));
    return h("form", { className: cx("al-form", p.className), onSubmit: submit },
      h(Field, { name: "nome", label: "Nome", required: true, autoComplete: "name" }),
      h(Field, { name: "telefone", label: "WhatsApp", type: "tel", required: true, autoComplete: "tel" }),
      h(Field, { name: "email", label: "E-mail", type: "email", autoComplete: "email" }),
      h(Field, { name: "interesse", label: "Como podemos ajudar?", type: "select", options: interests, required: true }),
      h(Field, { name: "mensagem", label: "Conte-nos sobre a sua necessidade", type: "textarea", wide: true }),
      h("div", { className: "al-form__actions" }, h(Button, { type: "submit" }, p.submitLabel || "Falar com a Altiva"))
    );
  }

  function SiteHeader(p) {
    var links = p.links || [];
    var st = R.useState(false), open = st[0], setOpen = st[1];
    var tone = p.tone || "light";
    var attrs = { className: cx("al-header", "al-header--" + tone, open && "is-open", p.className) };
    if (tone === "dark") attrs["data-theme"] = "dark";
    return h("header", attrs,
      h("div", { className: "al-container al-header__inner" },
        h("a", { href: p.homeHref || "/", className: "al-header__brand", "aria-label": "Altiva — início" },
          h(Logo, { variant: "horizontal", tone: tone === "dark" ? "cream" : "navy", height: 32, alt: "" })),
        h("button", { className: "al-header__toggle", "aria-expanded": open, "aria-controls": "al-nav", onClick: function () { setOpen(!open); } }, open ? "Fechar" : "Menu"),
        h("nav", { id: "al-nav", className: "al-header__nav", "aria-label": "Principal" },
          links.map(function (l, i) { return h("a", { key: i, href: l.href, className: cx("al-header__link", l.current && "is-current"), "aria-current": l.current ? "page" : undefined }, l.label); }),
          p.cta ? h(Button, { href: p.cta.href, className: "al-header__cta" }, p.cta.label) : null)));
  }

  function SiteFooter(p) {
    var cols = p.columns || [];
    var contacts = p.contacts || [];
    return h("footer", { className: cx("al-footer", p.className), "data-theme": "dark" },
      h("div", { className: "al-container" },
        h("div", { className: "al-footer__top" },
          h("div", { className: "al-footer__brand" },
            h(Logo, { variant: "horizontal-autonomia", tone: "cream", height: 44 }),
            p.tagline ? h("p", { className: "small al-footer__tagline" }, p.tagline) : null),
          cols.map(function (c, i) {
            return h("div", { className: "al-footer__col", key: i },
              h("p", { className: "eyebrow" }, c.title),
              h("ul", null, (c.links || []).map(function (l, j) { return h("li", { key: j }, h("a", { href: l.href, className: "small" }, l.label)); })));
          }),
          contacts.length ? h("div", { className: "al-footer__col" },
            h("p", { className: "eyebrow" }, "Contato"),
            h("ul", null, contacts.map(function (l, j) { return h("li", { key: j }, h("a", { href: l.href, className: "small" }, l.label)); }))) : null),
        h("div", { className: "al-footer__bottom small" },
          h("span", null, p.legal || "© Altiva · João Pessoa – PB"),
          (p.legalLinks || []).map(function (l, j) { return h("a", { key: j, href: l.href }, l.label); }))));
  }

  var api = { Section: Section, SiteHeader: SiteHeader, SectionHeading: SectionHeading, Button: Button, Statement: Statement, ServiceCard: ServiceCard, FeatureList: FeatureList, ProcessSteps: ProcessSteps, Checklist: Checklist, Pattern: Pattern, ContactForm: ContactForm, SiteFooter: SiteFooter, Logo: Logo };
  window.Altiva = Object.assign(window.Altiva || {}, api);
})();
