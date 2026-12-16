// src/config/form.config.js

export const FORM_CONFIG = {
  hubspot: {
    region: "na1",
    portalId: "20122740",
    formId: "a7a1a71d-fee0-4c1b-85ea-05aede171179",
    submitBaseUrl: "https://api.hsforms.com/submissions/v3/integration/submit",
  },

  chili: {
    tenant: "athena",
    router: "specialized-assistant-router",
    formIds: ["athn_form"],
  },

  fallbackValue: "athena20122740",

  animationTime: 300,

  utm: {
    // On: updateUTMS() reads the URL and the _athn_utms cookie and writes the
    // utm_* / x_click_id hidden inputs. The enterprise-signup markup authors
    // those inputs but leaves them empty, so with capture off they posted to
    // HubSpot as blank strings even when the URL carried campaign params.
    enabled: true,
  },

  ga4: {
    // On: ga4_clientid / ga4_sessionid are filled from the _ga and
    // _ga_F88E4P7L9R cookies. Like the utm_* inputs, the enterprise-signup
    // markup authors these but leaves them empty, so with capture off they
    // posted to HubSpot blank.
    enabled: true,
  },

  prefill: {
    // URL-driven step prefill (pq/pv pairs), which stamps [skip][prefilled]
    // on matching steps. Unrelated to autofillFields, which still runs.
    enabled: false,
  },

  attribution: {
    // GA4 dataLayer step events, matching callflowmerge, which has no such
    // flag and so always fires. Off silenced every athena_attribution push,
    // including the calendar conversion event. vowelCheck() is a submit-time
    // spam gate, not analytics, and ran either way.
    enabled: true,
  },

  progressBar: {
    // One step means nothing to track. Off leaves the bar unwritten and the
    // [mask=progressbar] wrapper collapsed.
    enabled: false,
  },

  excludedAttributionSteps: [
    "loading",
    "email",
    "info",
    "loading_chili",
    "calendar",
    "success",
    "error",
    "closed",
  ],

  // Off for the bare form — the only rule belonged to quiz step 18. Kept here
  // rather than deleted so the full flow can be restored in one edit.
  conditionalFields: [
    // {
    //   field: "hbform_q18_extrahelp",
    //   value: "other",
    //   targetSelector: '[conditional="hbform_q18_extrahelp"]',
    //   secondaryField: "hbform_q18_extrahelp_secondary"
    // }
  ],

  optionalBlankFields: [
    "hbform_q18_extrahelp_secondary",
    "optin_email",
    "optin_sms",
  ],

  // Fields written once the form finishes initializing, after the HubSpot-driven
  // fields have been rendered. Applied in order: hdyhau_secondary is shown and
  // cleared by the hdyhau_primary change handler, so the primary must come
  // first. Select values must match the option values HubSpot returns.
  //
  // Empty for the enterprise form — the visitor answers hdyhau themselves. The
  // All In event build hardwired this to Events / Allin.
  autofillFields: [],

  progressSteps: [
    "8",
    "9",
    "9-founders-pricing",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "16-founders-hiring",
    "17",
    "18",
    "18-branch-2",
    "loading",
    "email",
    "info",
    "calendar",
    "success",
  ],

  // Steps that pin the progress bar to 100%. The quiz is over by the time the
  // email step is reached, so everything from there on stays full.
  progressCompleteSteps: [
    "email",
    "info",
    "call",
    "call-t3",
    "calendar",
    "loading_chili",
    "success"
  ],

  bannedCountryRedirect: {
    // Off: no submit-time redirect on the phone field's selected country.
    // The list below is kept intact for when it is switched back on.
    enabled: false,
  },

  honeypot: {
    // Off: the [honey] field is no longer checked at submit, and the
    // .honeycontainer markup is left in the page.
    enabled: false,
  },

  bannedCountries: [
    "ph",
    "vn",
    "id",
    "in",
    "ng",
    "my",
    "ke",
    "gt",
  ],

  steps: {
    // First step faded in on page load. Also add it to noBackButtonSteps.
    // Enterprise flow is email -> info; info still carries [cmd=proceed][last]
    // and is the step that submits.
    initialStep: "email",
  },

  noBackButtonSteps: [
    "1",
    "loading",
    "email",
    "loading_chili",
    "calendar",
    "success",
    "error",
    "closed",
    "call",
    "call-t3"
  ],

  // Stamped at submit with the visitor's local date as MM/DD/YYYY. The input
  // is created on #athn_form if the Webflow markup does not carry it.
  //
  // Off for the enterprise form: nothing writes optin_email_dateconsented.
  // The enterprise-signup markup does not carry that input, so with this off
  // the field drops out of the payload entirely rather than posting blank.
  consentDateField: {
    enabled: false,
    name: "optin_email_dateconsented",
  },

  // Written on load, after the UTMs. With `value` set, the URL must carry
  // param=value (matched case-insensitively) and the configured value is
  // written to `field`. Without `value`, whatever the URL carries for `param`
  // is copied into `field` as-is. The input is created on #athn_form if the
  // Webflow markup does not carry it. No match / no param writes nothing.
  //
  // Independent of prefill.enabled: pv1 here is a plain param, not a pq/pv
  // step prefill pair, and never skips a step.
  urlParamStamps: [
    {
      // No `value`: every Specialist LP (Specialistlp-marketing,
      // Specialistlp-bookkeeping, ...) stamps its own lp as-is.
      id: "specialist_assistant_lp",
      param: "lp",
      field: "formstamp_specialistassistantlp",
    },
    {
      id: "role_description_pv1",
      param: "pv1",
      field: "hbform_q9_role_description",
    },
  ],

  redirectUrls: {
    bannedCountry: "https://jobs.athena.com",
  },

  branching: {
    enabled: false,

    rules: {
      "1": {
        field: "hbform_q1_worked_with_an_assistant",
        fallbackBranch: "1",

        map: {
          "yes_but_not_currently": "1",
          "yes_i_have_one_now": "1",
          "no_never": "2",
        },

      },
    },
  },

  referralRock: {
    enabled: false,
    debug: false,

    paramName: "REFERRALCODE",
    cookieName: "REFERRALCODE",
    legacyCookieName: "_athn",

    utmCookieName: "_athn_utms",
    eligibleCookieName: "_athn_rr_eligible",

    cookieMaxAge: 60 * 60 * 24 * 30,

    exposeLegacyGlobal: true,
  },

  scoring: {
    enabled: false,

    outputFields: {
      score: "leadscoring_score",
      tier: "leadscoring_tier",
    },

    tiers: [
      {
        name: "tier_1",
        minScore: 13,
      },
      {
        name: "tier_2",
        minScore: 5,
      },
      {
        name: "tier_3",
        minScore: 0,
      },
    ],

    forceTierRules: [
      {
        id: "blocked_email_domain",
        type: "email_domain",
        field: "email",
        tier: "tier_3",
        domains: [
          "redwirespace.com",
          "maxspace.com",
          "mytimein.io",
          "thedanielramsey.com",
          "ascendbuild.co",
          "bruntwork.co",
          "getmagic.com",
          "wingassistant.com",
          "myoutdesk.com",
          "pearltalent.com",
        ],
      },
    ],

    questions: [
      {
        id: "hbform_q1_worked_with_an_assistant",
        source: "field",
        field: "hbform_q1_worked_with_an_assistant",
        maxPoints: 6,

        options: {
          "yes_i_have_one_now": 6,
          "yes_but_not_currently": 6,
        },
      },

      {
        id: "hbform_q2_current_workload",
        source: "field",
        field: "hbform_q2_current_workload",
        maxPoints: 6,

        options: {
          "overloaded": 6,
          "constantly_firefighting": 6,
        },
      },

      {
        id: "hbform_q5_day_to_day_tasks",
        source: "field",
        field: "hbform_q5_day_to_day_tasks",
        maxPoints: 6,

        options: {
          "calendar__scheduling": 6,
          "email_inbox_management": 6,
        },
      },

      {
        id: "hbform_q7_personal_logistics",
        source: "field",
        field: "hbform_q7_personal_logistics",
        maxPoints: 6,

        options: {
          "travel_logistics_for_personal_trips": 6,
        },
      },

      {
        id: "hbform_q17_timeline",
        source: "field",
        field: "hbform_q17_timeline",
        maxPoints: 6,

        options: {
          "asap_this_is_a_priority": 6,
        },
      },

      {
        id: "hdyhau_primary",
        source: "field",
        field: "hdyhau_primary",
        maxPoints: 25,

        options: {
          "Referral": 25,
        },
      },

      {
        id: "utm_medium_referral",
        source: "utm",
        field: "utm_medium",
        maxPoints: 25,

        options: {
          "clientreferral": 25,
        },
      },

      {
        id: "utm_medium_affiliate",
        source: "utm",
        field: "utm_medium",
        maxPoints: 5,

        options: {
          "affiliate": 5,
        },
      },
    ],
  },

  visibility: {
    enabled: true,

    globalName: "__ATHENA_FLAGS__",

    referrerRules: [
      {
        id: "founders_at_scale",
        referrerIncludes: "foundersatscale.com",
        flag: "founders-at-scale",
      },
    ],

    answerRules: [
      {
        id: "show_call_step",
        step: "17",
        field: "hbform_q17_timeline",
        value: "asap_this_is_a_priority",
        flag: "call-flow",
        action: "enable",

        // Rule is inert unless Webflow sets
        // window.AthenaForm.webflowGlobals.call = true
        requiresWebflowGlobal: "call"
      }
    ],

    selectors: {
      elements: "[data-athena-show]",
      steps: "[data-athena-step-flag]",
    },

    attributes: {
      elements: "data-athena-show",
      steps: "data-athena-step-flag",
    },
  },

  formSchema: {
    // Must stay on for versioning to reach HubSpot: writeSnapshot() returns
    // early when this is false, so neither leadformversion nor leadformjson
    // gets written and neither appears in the submission payload.
    enabled: true,

    outputJsonField: "leadformjson",
    outputVersionField: "leadformversion",

    formVersion: "Specialist 1.0.3",
    formEffectivityDate: "2026-12-17",
    formVersionContext: "Optional optin_email/optin_sms consent checkboxes",

    formSelector: "#athn_form",
    stepSelector: "[step]",

    addedElementSelector: "[context]",

    excludedSteps: [
      "loading",
      "loading_chili",
      "calendar",
      "success",
      "error",
      "closed"
    ],

    excludedHiddenFields: [
      "leadformversion",
      "leadformjson",
      "form_version",
      "form_effectivity_date",
      "form_version_context",
      "form_snapshot_json",
      "form_schema_json",
      "schema_version",
      "cc-num",
      "extra_contact"
    ]
  },

  callStep: {
    // Master off for the bare form. When false the call flow never runs, no
    // matter what Webflow sets on webflowGlobals.call.
    enabled: false,

    redirectUrl: "https://athenago.zoom.us/j/89937607407",

    // Master switch for the whole call flow. Set from Webflow at runtime:
    //   window.AthenaForm.webflowGlobals.call = true
    // When it is absent or falsy, every lead goes through the normal
    // ChiliPiper booking flow. Set requireWebflowGlobal to false to run the
    // call flow off the visibility flag alone (pre-gate behavior).
    requireWebflowGlobal: true,
    webflowGlobalKey: "call"
  },

};