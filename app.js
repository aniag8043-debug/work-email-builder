/* Naengsu Studio · Micro web tool 04
 * Work Email Builder — polite refusals, notices & business email in 10 seconds
 * 100% client-side: no network requests, no cookies, no tracking.
 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var LS_KEY = 'naengsu-we-04-email-v1';
  var PRESETS = ['decline', 'reschedule', 'declineProposal', 'request', 'notice', 'thanks'];
  var TONES = ['formal', 'warm', 'concise', 'exec'];
  var RELS = ['client', 'boss', 'colleague', 'partner', 'candidate'];
  var MAX_HISTORY = 3;
  var HISTORY_DELAY = 1500;

  /* ============================================================
   *  i18n dictionary — ui + presets + templates + samples
   * ============================================================ */
  var DICT = {
    /* ---------------------------------------------------------- EN */
    en: {
      ui: {
        'meta.title': 'Work Email Builder — Polite Refusal, Notice & Request Email in 10 Seconds — Naengsu Studio',
        'meta.desc': 'Free in-browser tool: pick one of six work situations and four tones, type your key message, and get a ready-to-send subject and body in real time. Decline a meeting, reschedule, decline a proposal, request & reminder, team notice, thank-you. One-click copy, recent 3 history, JSON export, A4 print. No sign-up.',

        'band.text': 'Launch Special — 50% Off Naengsu Studio Guides',
        'band.codePrefix': 'Code',
        'band.auto': 'auto-applied',

        'nav.builder': 'Builder',
        'nav.resources': 'Resources',
        'nav.hub': 'Hub ↗',
        'nav.langAria': 'Language',

        'hero.eyebrow': 'Naengsu Studio · Free micro tool 04',
        'hero.title': 'A polite work email <em>in 10 seconds.</em>',
        'hero.lede': 'Pick the situation and the tone, type the key message, and get a ready-to-send subject line and body — decline a meeting, reschedule, turn down a proposal, ask for a favour, post a team notice or say thank you. Add the relationship and an alternative or deadline, then copy it or print it as a clean A4 letter. Everything stays in your browser.',
        'hero.pill1': '6 situations · 4 tones',
        'hero.pill2': 'Korean & English live toggle',
        'hero.pill3': 'Subject + body copy in one click',
        'hero.pill4': 'Recent 3 history · JSON export',
        'hero.pill5': 'No sign-up · No tracking',
        'hero.cta1': 'Open the builder',

        'ed.kicker': '01 — Builder',
        'ed.title': 'Pick a situation. <em>Say it politely.</em>',
        'ed.sub': 'Choose one of six everyday work situations and a tone. Fill in who you are writing to and the one message that matters; the subject line and body update as you type. Add an alternative time or a deadline, and never send a stiff or rushed email again.',
        'step.situation': '1 · Situation',
        'step.tone': '2 · Tone',
        'step.details': '3 · Details',
        'f.recipientLabel': 'Recipient',
        'f.recipientPh': 'e.g., Jihun Park',
        'f.relationLabel': 'Relationship',
        'f.contentLabel': 'Key message',
        'f.altLabel': 'Alternative / deadline',
        'f.altOptional': 'optional',
        'f.senderLabel': 'Your name',
        'f.senderPh': 'e.g., Minsoo Kim',
        'f.remindLabel': 'Write as a reminder (already sent once)',
        'ed.sample': 'Fill example',
        'ed.reset': 'Reset',
        'ed.saved': 'Saved automatically',
        'ed.savedAt': 'Saved · {time}',
        'ed.resetAsk': 'Clear the fields and go back to an empty draft? Your recent history stays.',
        'ed.hint': 'Only “Key message” is required — the rest makes it feel personal.',
        'ed.sampleToast': 'Example filled in.',
        'ed.resetToast': 'Cleared.',

        'prev.kicker': 'Live preview',
        'prev.copyAll': '📋 Copy subject + body',
        'prev.copyBody': 'Copy body only',
        'prev.exportJson': 'Export JSON',
        'prev.print': '🖨️ Print / Save as PDF',

        'sheet.kicker': 'Work Email',
        'sheet.subjectLabel': 'Subject',
        'sheet.to': 'To',
        'sheet.from': 'From',
        'sheet.rel': 'Relationship',
        'sheet.none': 'Not set',
        'sheet.foot': 'Work Email Builder',

        'toast.copyAll': 'Subject and body copied.',
        'toast.copyBody': 'Body copied.',
        'toast.copyFail': 'Copy was blocked — select the text and copy it manually.',
        'toast.export': 'JSON file downloaded.',
        'toast.history': 'Restored from history.',
        'toast.histClear': 'History cleared.',

        'stats.title': 'This email',
        'stats.chars': 'Characters',
        'stats.paras': 'Paragraphs',
        'stats.read': 'Read (sec)',
        'stats.note': 'Counted from the generated subject and body. Saved only in this browser.',

        'how.title': 'How to use it',
        'how.step1': 'Pick a situation and a tone. “Fill example” shows a complete Korean or English draft.',
        'how.step2': 'Type the recipient, key message and an alternative or deadline. The relationship adjusts the greeting and courtesy line.',
        'how.step3': 'Copy the subject and body, or print / save it as a clean A4 letter.',
        'how.tip': 'Copy tip: “Copy body only” is handy when you paste into Gmail or Outlook and keep your own signature. The subject stays in its own line at the top of the sheet.',

        'hist.title': 'Recent 3',
        'hist.empty': 'Finished or copied drafts are kept here — the last three only, in this browser.',
        'hist.clear': 'Clear history',
        'hist.use': 'Load this draft',
        'hist.summary': '{preset} · {tone} · {time}',

        'done.title': 'Sent the email? Keep the follow-up ready.',
        'done.sub': 'Our free browser tools and 2027 planners pair with busy work days. Every Gumroad guide is 50% off with LAUNCH50.',
        'done.cta1': 'Free Prompt Builder →',
        'done.cta2': 'Gumroad · 50% off →',

        'res.kicker': '02 — Keep going',
        'res.title': 'Free to start. <em>Calm upgrades</em> if you want more.',
        'res.sub': 'Everything below is a real, live Naengsu Studio item: free Notion and Gumroad starters, our other free browser tools, 50%-off Gumroad guides with LAUNCH50 (auto-applied in these links), two live books on Amazon, and the NaengsuStudio Etsy shop through our Share & Save link.',
        'res.freeTitle': 'Free starters',
        'free1.badge': 'Notion · Free',
        'free1.title': '2027 Weekly OS — Korean Lite',
        'free1.desc': 'A one-page weekly OS plus 3 AI prompts — the Korean taster, ready to duplicate in Notion.',
        'free1.cta': 'Duplicate on Notion',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': 'Free Starter Kit · 10 pages',
        'free2.desc': 'A sampler of the planner and prompt packs — pay $0+ and keep it.',
        'free2.cta': 'Get the free kit',
        'free3.badge': 'Free tool 01 · EN / 한',
        'free3.title': '2027 AI Prompt Builder & Weekly Checklist',
        'free3.desc': 'Our first free browser tool: build work prompts and print a one-page weekly focus sheet.',
        'free3.cta': 'Open the free tool',
        'free4.badge': 'Free tool 02 · EN / 한',
        'free4.title': '2027 Habit & Goal Tracker — A4 PDF',
        'free4.desc': 'Weekly, monthly and 12-week habit sheets with a live A4 preview and JSON / CSV export.',
        'free4.cta': 'Open the free tool',
        'free5.badge': 'Free tool 03 · EN / 한',
        'free5.title': '2027 Weekly Timeblock & Meeting 3-Line Summary',
        'free5.desc': 'Block the week 08:00–20:00 and wrap any meeting in three lines — one-page A4 PDF.',
        'free5.cta': 'Open the free tool',
        'free6.badge': 'Hub · All in one',
        'free6.title': 'Naengsu Studio 2027 Hub',
        'free6.desc': 'Every free tool, guide, planner and store link on one calm page.',
        'free6.cta': 'Open the hub',
        'res.paidTitle': 'Digital guides & packs',
        'res.paidPill': '50% off',
        'paid.bundleBadge': 'Best value · All 6 products',
        'paid.bundleSub': '$63 value → $19.50 with LAUNCH50',
        'paid.bundleDesc': 'The Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible and both kawaii planner packs — one ZIP, instant download.',
        'paid.bundleCta': 'Get the bundle',
        'paid.autoShort': 'applied automatically at checkout',
        'paid.get': 'Get it',
        'paid.allCta': 'See everything on the hub →',
        'paid.planSub': '30-page A4 & iPad PDF · printable',
        'paid.planDesc': 'A gentle 2027 structure: monthly spreads, weekly and daily time-blocks and habit trackers — the full-year companion to this sheet.',
        'paid.promptsSub': '38-page PDF + copy-paste Markdown',
        'paid.promptsDesc': 'Thirty copy-paste prompts for email, meetings, reports, analysis, planning and content.',
        'paid.sbSub': '46-page linked PDF + 12 databases + 12 templates · English',
        'paid.sbDesc': 'A calm Notion-style life OS: goals, projects, reviews and 9 trackers — the full-year companion to this sheet.',
        'paid.execSub': '60-page PDF + Markdown + CSV · English',
        'paid.execDesc': '50 executive-grade prompts for reports, proposals, strategy and meetings.',
        'paid.springSub': '30-page A4 colour planner + 18 transparent PNG stickers',
        'paid.springDesc': 'A seasonal 2027 planner for GoodNotes or print — January to June spreads plus 18 watercolour stickers.',
        'paid.bgSub': '50 JPG backgrounds · 30 ultrawide 16:9 + 20 square',
        'paid.bgDesc': 'Clean 4K backgrounds for slides, Notion covers and video calls — five themes with no text or watermark.',
        'paid.auditSub': '16-page A4 PDF + 3 CSV templates · English',
        'paid.auditDesc': 'A 16-page A4 money system: annual dashboard, monthly budget, a subscription audit with Keep · Downgrade · Cancel verdicts, a side-hustle log and 3 CSV templates.',
        'paid.mosSub': '16-page A4 PDF + 3 CSV templates + 5 AI prompts · English',
        'paid.mosDesc': 'A 16-page A4 meeting system: a 30-day meeting audit, meeting cost calculator, timeboxed agendas, a decision log, 3-line summaries and 3 CSV templates.',
        'res.booksTitle': 'Books & printable planners',
        'res.amazonHead': 'Live · 2',
        'res.amazonSub': 'Kindle eBook · Paperback',
        'book.am1meta': '50 prompts for reports, proposals, strategy & meetings',
        'book.am2meta': '134 pages · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'View on Amazon',
        'res.etsyHead': 'Live · 7',
        'res.etsySub': 'printable PDF planners & digital packs — Share & Save link',
        'book.et1meta': '30 pages · A4 · print at home or on an iPad',
        'book.et2meta': '30× 16:9 + 20× 1:1 JPG · commercial use',
        'book.et3meta': 'transparent stickers · 1024 px',
        'book.et4meta': '14 pages · A4 · PDF + 3 CSV templates',
        'res.viewEtsy': 'View on Etsy',
        'res.etsyNote': 'More planner and sticker packs are in the same shop.',
        'res.viewEtsyShop': 'Visit the Etsy shop',
        'band2.title': 'Everything above is free. The guides keep the lights on.',
        'band2.sub': 'One-time purchases, instant download — 50% off with LAUNCH50, applied automatically through these links.',
        'band2.cta': 'See all products on the hub →',

        'footer.tagline': 'Calm 2027 systems & practical AI workflows — made in South Korea. Free micro tools, Notion templates and calm planners from one shelf.',
        'footer.ai': '<strong>AI disclosure.</strong> Naengsu Studio tools, templates, articles and this page were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher.',
        'footer.privacy': 'Private by design: your drafts and history stay in this browser\'s local storage. No account, no server, no tracking.',
        'footer.made': 'Made with care — and a little AI.'
      },

      presets: {
        decline: { name: 'Decline a meeting', blurb: 'Say no to an invitation kindly' },
        reschedule: { name: 'Reschedule', blurb: 'Move or rearrange a meeting' },
        declineProposal: { name: 'Decline a proposal', blurb: 'A polite no to an offer or quote' },
        request: { name: 'Request & reminder', blurb: 'Ask for a favour or follow up' },
        notice: { name: 'Internal notice', blurb: 'Team announcement & cooperation' },
        thanks: { name: 'Thank-you & follow-up', blurb: 'Gratitude after a meeting or help' }
      },
      tones: {
        formal: { name: 'Formal & polite', blurb: 'Polite, professional, first contact' },
        warm: { name: 'Warm & friendly', blurb: 'Close colleague or long-time partner' },
        concise: { name: 'Short & direct', blurb: 'Busy reader, just the point' },
        exec: { name: 'For executives & clients', blurb: 'Most deferential and careful' }
      },
      rels: {
        client: { name: 'Client / business partner' },
        boss: { name: 'Manager / executive' },
        colleague: { name: 'Colleague / team' },
        partner: { name: 'Vendor / partner agency' },
        candidate: { name: 'Candidate / applicant' }
      },
      placeholders: {
        content: '[your key message]'
      },
      relNote: {
        client: 'Thank you for your continued partnership.',
        boss: 'I appreciate your continued support.',
        colleague: 'I hope your week is going well.',
        partner: 'Thank you for your ongoing collaboration.',
        candidate: ''
      },
      ph: {
        decline: { content: 'e.g., I already have a prior commitment at that time and won\'t be able to attend.', alt: 'e.g., after 2 p.m. on December 26' },
        reschedule: { content: 'e.g., I would like to move our December 24, 10 a.m. meeting to next week.', alt: 'e.g., Tuesday or Wednesday morning, December 29–30' },
        declineProposal: { content: 'e.g., we are unable to move forward with the proposal at this time, as it exceeds our current budget.', alt: 'e.g., during next quarter\'s budget planning in January' },
        request: { content: 'e.g., Could you please resend the revised quote with the updated delivery date?', alt: 'e.g., 3 p.m. on Friday, December 26' },
        notice: { content: 'e.g., Please submit your year-end expense documents by the deadline below.', alt: 'e.g., Thursday, December 31, 5 p.m.' },
        thanks: { content: 'e.g., Thank you for the warm welcome and thoughtful advice at yesterday\'s meeting.', alt: 'e.g., I will send the revised proposal by next Tuesday.' }
      },
      samples: {
        decline: {
          recipient: 'Jihun Park', relation: 'client',
          content: 'I already have a prior commitment at that time and won\'t be able to attend.',
          alt: 'after 2 p.m. on December 26', sender: 'Minsoo Kim'
        },
        reschedule: {
          recipient: 'Jihun Park', relation: 'client',
          content: 'I would like to move our December 24, 10 a.m. meeting to next week.',
          alt: 'Tuesday or Wednesday morning, December 29–30', sender: 'Minsoo Kim'
        },
        declineProposal: {
          recipient: 'Yujin Choi', relation: 'client',
          content: 'we are unable to move forward with the proposal at this time, as it exceeds our current budget.',
          alt: 'during next quarter\'s budget planning in January', sender: 'Minsoo Kim'
        },
        request: {
          recipient: 'Seoyeon Lee', relation: 'colleague',
          content: 'Could you please resend the revised quote with the updated delivery date?',
          alt: '3 p.m. on Friday, December 26', sender: 'Minsoo Kim'
        },
        notice: {
          recipient: 'Team', relation: 'colleague',
          content: 'Please submit your year-end expense documents by the deadline below.',
          alt: 'Thursday, December 31, 5 p.m.', sender: 'Minsoo Kim'
        },
        thanks: {
          recipient: 'Jihun Park', relation: 'client',
          content: 'Thank you for the warm welcome and thoughtful advice at yesterday\'s meeting.',
          alt: 'I will send the revised proposal by next Tuesday.', sender: 'Minsoo Kim'
        }
      },
      subject: {
        decline: {
          formal: { tpl: 'Re: {topic}', fb: 'your meeting invitation' },
          warm: { tpl: 'Re: {topic}', fb: 'your invitation' },
          concise: { tpl: 'Re: {topic}', fb: 'your meeting invitation' },
          exec: { tpl: 'Re: {topic}', fb: 'your meeting invitation' }
        },
        reschedule: {
          formal: { tpl: 'Reschedule request — {topic}', fb: 'Could we find another time?' },
          warm: { tpl: 'Reschedule request — {topic}', fb: 'Could we find another time?' },
          concise: { tpl: 'Reschedule request — {topic}', fb: 'Reschedule request' },
          exec: { tpl: 'Reschedule request — {topic}', fb: 'A request to adjust our meeting time' }
        },
        declineProposal: {
          formal: { tpl: 'Re: {topic}', fb: 'your proposal and quote' },
          warm: { tpl: 'Re: {topic}', fb: 'your proposal' },
          concise: { tpl: 'Re: {topic}', fb: 'your proposal' },
          exec: { tpl: 'Re: {topic}', fb: 'your proposal and quotation' }
        },
        request: {
          formal: { tpl: 'Request: {topic}', fb: 'could you help with the following?' },
          warm: { tpl: 'Quick favor — {topic}', fb: 'could you help with something?' },
          concise: { tpl: 'Request: {topic}', fb: 'could you check this?' },
          exec: { tpl: 'Request: {topic}', fb: 'could you support this request?' }
        },
        notice: {
          formal: { tpl: 'Notice: {topic}', fb: 'team announcement — your cooperation appreciated' },
          warm: { tpl: 'Heads-up: {topic}', fb: 'a quick note for the team' },
          concise: { tpl: 'Notice: {topic}', fb: 'please review' },
          exec: { tpl: 'Notice: {topic}', fb: 'team announcement — please review' }
        },
        thanks: {
          formal: { tpl: 'Thank you — following up after our meeting', fb: 'Thank you' },
          warm: { tpl: 'Thank you so much — that was great!', fb: 'Thank you' },
          concise: { tpl: 'Thank you', fb: 'Thank you' },
          exec: { tpl: 'Thank you for your time', fb: 'Thank you' }
        }
      },
      tpl: {
        decline: {
          formal: {
            open: 'Thank you for the invitation — I appreciate you thinking of me.',
            core: 'Unfortunately, {content} I am sorry that I will not be able to join you this time.',
            alt: 'If the schedule can be rearranged, I would be available {alt}. Please let me know if that could work.',
            close: 'Thank you again for the invitation, and I hope to see you at a future occasion.'
          },
          warm: {
            open: 'Thanks so much for the invite!',
            core: 'Sadly, {content} I\'m really sorry to miss it.',
            alt: 'If the timing can flex, {alt} would work for me — just let me know!',
            close: 'Hope we can catch up another time. Thanks again for thinking of me!'
          },
          concise: {
            open: 'Thanks for the invite.',
            core: '{content} Sorry I can\'t make it this time.',
            alt: 'Alternative: {alt}.',
            close: 'Thanks for understanding.'
          },
          exec: {
            open: 'Thank you for the kind invitation.',
            core: 'I regret to say that {content} Please accept my apologies.',
            alt: 'Should the schedule allow, I would be glad to join {alt}. Please let me know if that is possible.',
            close: 'Thank you for your understanding, and I look forward to the next opportunity to meet.'
          }
        },
        reschedule: {
          formal: {
            open: 'I hope this message finds you well. I am writing to ask about our upcoming meeting.',
            core: 'Would it be possible to adjust our meeting? {content}',
            alt: 'I am available {alt}. Please let me know a time that works for you and I will adjust.',
            close: 'I apologize for any inconvenience this may cause. Thank you for your flexibility.'
          },
          warm: {
            open: 'Hope you\'re having a good week! Quick favor about our meeting.',
            core: '{content} Would that be okay with you?',
            alt: 'I\'m flexible — {alt} works well on my side. Happy to shift if another time is easier!',
            close: 'Sorry for the shuffle, and thanks for being flexible!'
          },
          concise: {
            open: 'Could we adjust our meeting time?',
            core: '{content}',
            alt: 'Available: {alt}.',
            close: 'Please send a time that works and I\'ll confirm.'
          },
          exec: {
            open: 'I hope you are well. I am writing to request a small adjustment to our schedule.',
            core: 'Specifically, {content}',
            alt: 'My availability is {alt}. If another window suits you better, I would be glad to rearrange.',
            close: 'Thank you for your understanding, and my apologies for any inconvenience.'
          }
        },
        declineProposal: {
          formal: {
            open: 'Thank you for sending your proposal and quote. We have reviewed them carefully.',
            core: 'Unfortunately, {content}',
            alt: 'We would, however, be glad to revisit this {alt}.',
            close: 'We genuinely appreciate the effort you put into this proposal and hope we can work together in the future.'
          },
          warm: {
            open: 'Thanks so much for sending over your proposal — I can tell a lot of care went into it.',
            core: 'After looking at it from a few angles, {content} I\'m sorry.',
            alt: 'I\'d still love to keep the door open — we would be happy to revisit this {alt}.',
            close: 'I really appreciate your time on this, and I hope we can find another way to work together soon.'
          },
          concise: {
            open: 'Thank you for the proposal. I\'ve reviewed it.',
            core: 'Unfortunately, {content}',
            alt: 'We could revisit this {alt}.',
            close: 'I appreciate your effort and will keep you in mind for future needs.'
          },
          exec: {
            open: 'Thank you for submitting your proposal and quotation. We have given it careful internal review.',
            core: 'After careful consideration, {content}',
            alt: 'We may be in a position to revisit this {alt}.',
            close: 'We appreciate the work behind your proposal and regret that we are unable to proceed on this occasion. We hope to have the opportunity to work together in the future.'
          }
        },
        request: {
          formal: {
            open: 'I am writing to ask for your help with the following.',
            openRemind: 'I am writing to follow up on my earlier message about the following.',
            core: '{content}',
            alt: 'It would be great to have this by {alt}. Please let me know if that timing is difficult.',
            close: 'Please let me know if you need anything from me. Thank you for your help.'
          },
          warm: {
            open: 'Hope you\'re doing well! Could I ask a quick favor?',
            openRemind: 'Just floating this back up in case it got buried!',
            core: '{content}',
            alt: 'Would {alt} work for you? Let me know if that\'s tight.',
            close: 'Thanks so much — really appreciate it!'
          },
          concise: {
            open: 'Quick request:',
            openRemind: 'Following up on my earlier message.',
            core: '{content}',
            alt: 'Deadline: {alt}.',
            close: 'Please confirm when you get a chance.'
          },
          exec: {
            open: 'I am writing with a request and would be grateful for your support.',
            openRemind: 'I am following up on my earlier note and appreciate your attention to it.',
            core: '{content}',
            alt: 'If possible, it would help to have this by {alt}. Please let me know if the timing can be adjusted.',
            close: 'Thank you for your time and support.'
          }
        },
        notice: {
          formal: {
            open: 'Please see the following notice regarding our team.',
            core: '{content}',
            alt: 'The deadline is {alt}. If this is difficult for you, please let me know in advance.',
            close: 'Thank you in advance for your cooperation.'
          },
          warm: {
            open: 'Quick heads-up!',
            core: '{content}',
            alt: 'The deadline is {alt}. If anything gets in the way, just ping me!',
            close: 'Thanks so much for helping make this smooth!'
          },
          concise: {
            open: 'Notice:',
            core: '{content}',
            alt: 'Deadline: {alt}.',
            close: 'Please confirm once done.'
          },
          exec: {
            open: 'Please note the following team announcement.',
            core: '{content}',
            alt: 'The deadline is {alt}. If you foresee any difficulty, please inform me in advance.',
            close: 'Your full cooperation is greatly appreciated.'
          }
        },
        thanks: {
          formal: {
            open: 'I wanted to follow up after our meeting.',
            core: '{content}',
            alt: '{alt}',
            close: 'I look forward to staying in touch.'
          },
          warm: {
            open: 'I just wanted to say — that was a great conversation!',
            core: '{content}',
            alt: 'Also, {alt}',
            close: 'Let\'s definitely keep in touch — talk soon!'
          },
          concise: {
            open: 'Following up after our meeting.',
            core: '{content}',
            alt: '{alt}',
            close: 'Looking forward to staying in touch.'
          },
          exec: {
            open: 'I am writing to express my sincere thanks for your time.',
            core: '{content}',
            alt: 'In addition, {alt}',
            close: 'I look forward to our continued collaboration.'
          }
        }
      }
    },

    /* ---------------------------------------------------------- KO */
    ko: {
      ui: {
        'meta.title': '업무 메일 생성기 — 정중한 거절문·공지·요청 메일 10초 완성 — 냉수 스튜디오',
        'meta.desc': '무료 브라우저 도구: 상황 6종과 톤 4종을 고르고 핵심 내용만 적으면 정중한 업무 메일의 제목과 본문이 실시간으로 만들어집니다. 일정 거절·일정 조율·제안 거절·업무 요청·사내 공지·감사 인사, 제목+본문 원클릭 복사, 최근 3개 히스토리, JSON 내보내기, A4 인쇄. 회원가입 없음.',

        'band.text': '런칭 특가 — 냉수 스튜디오 가이드 50% 할인',
        'band.codePrefix': '코드',
        'band.auto': '자동 적용',

        'nav.builder': '메일 작성',
        'nav.resources': '자료',
        'nav.hub': '허브 ↗',
        'nav.langAria': '언어',

        'hero.eyebrow': '냉수 스튜디오 · 무료 마이크로 툴 04',
        'hero.title': '10초 만에 끝내는 <em>정중한 업무 메일.</em>',
        'hero.lede': '상황과 톤만 고르고 핵심 내용을 적으면 보낼 수 있는 제목과 본문이 바로 만들어집니다 — 일정 거절, 일정 조율·연기, 제안·견적 거절, 업무 요청·리마인드, 사내 공지·협조 요청, 감사·후속 인사. 관계와 대안·기한을 넣어 다듬고, 복사하거나 깔끔한 A4 편지로 인쇄하세요. 모든 내용은 이 브라우저에만 남습니다.',
        'hero.pill1': '상황 6종 · 톤 4종',
        'hero.pill2': '한/영 실시간 토글',
        'hero.pill3': '제목+본문 원클릭 복사',
        'hero.pill4': '최근 3개 히스토리 · JSON 내보내기',
        'hero.pill5': '회원가입·추적 없음',
        'hero.cta1': '메일 작성하기',

        'ed.kicker': '01 — 메일 작성',
        'ed.title': '상황만 고르면, <em>정중한 한 통.</em>',
        'ed.sub': '직장에서 자주 쓰는 상황 6가지와 톤 4가지를 고르세요. 받는 사람과 꼭 전해야 할 내용만 적으면 제목과 본문이 실시간으로 바뀝니다. 대안 일정이나 기한을 덧붙이면 더 자연스러운 메일이 됩니다.',
        'step.situation': '1 · 상황',
        'step.tone': '2 · 톤',
        'step.details': '3 · 내용',
        'f.recipientLabel': '받는 사람',
        'f.recipientPh': '예: 박지훈 팀장님',
        'f.relationLabel': '관계',
        'f.contentLabel': '핵심 내용',
        'f.altLabel': '대안 / 기한',
        'f.altOptional': '선택',
        'f.senderLabel': '보내는 사람',
        'f.senderPh': '예: 김민수',
        'f.remindLabel': '리마인드 메일로 쓰기 (이미 한 번 보낸 내용)',
        'ed.sample': '예시 채우기',
        'ed.reset': '초기화',
        'ed.saved': '자동 저장됨',
        'ed.savedAt': '저장됨 · {time}',
        'ed.resetAsk': '입력한 내용을 지우고 빈 초안으로 되돌릴까요? 최근 히스토리는 그대로 남습니다.',
        'ed.hint': '“핵심 내용”만 적어도 바로 쓸 수 있습니다. 나머지를 채우면 더 개인적인 메일이 됩니다.',
        'ed.sampleToast': '예시를 채웠습니다.',
        'ed.resetToast': '지웠습니다.',

        'prev.kicker': '실시간 미리보기',
        'prev.copyAll': '📋 제목+본문 복사',
        'prev.copyBody': '본문만 복사',
        'prev.exportJson': 'JSON 내보내기',
        'prev.print': '🖨️ 인쇄 / PDF로 저장',

        'sheet.kicker': '업무 메일',
        'sheet.subjectLabel': '제목',
        'sheet.to': '받는 사람',
        'sheet.from': '보내는 사람',
        'sheet.rel': '관계',
        'sheet.none': '미입력',
        'sheet.foot': '업무 메일 생성기',

        'toast.copyAll': '제목과 본문을 복사했습니다.',
        'toast.copyBody': '본문을 복사했습니다.',
        'toast.copyFail': '복사가 차단되었습니다. 본문을 직접 선택해 복사해 주세요.',
        'toast.export': 'JSON 파일로 내보냈습니다.',
        'toast.history': '히스토리에서 불러왔습니다.',
        'toast.histClear': '히스토리를 지웠습니다.',

        'stats.title': '이 메일',
        'stats.chars': '글자 수',
        'stats.paras': '문단',
        'stats.read': '읽기(초)',
        'stats.note': '생성된 제목과 본문 기준입니다. 이 브라우저에만 저장됩니다.',

        'how.title': '이렇게 쓰세요',
        'how.step1': '상황과 톤을 고르세요. “예시 채우기”를 누르면 완성된 한국어·영어 예시가 들어갑니다.',
        'how.step2': '받는 사람, 핵심 내용, 대안이나 기한을 적으세요. 관계에 따라 인사말과 첫 문장이 달라집니다.',
        'how.step3': '제목과 본문을 복사하거나, 깔끔한 A4 편지로 인쇄·PDF 저장하세요.',
        'how.tip': '복사 팁: Gmail·Outlook에 붙여 넣고 내 서명을 따로 쓰려면 “본문만 복사”가 편합니다. 제목은 시트 맨 위에 따로 표시됩니다.',

        'hist.title': '최근 생성 3개',
        'hist.empty': '복사하거나 입력을 마친 초안이 여기에 최근 3개까지 남습니다. 이 브라우저에만 저장됩니다.',
        'hist.clear': '히스토리 지우기',
        'hist.use': '이 초안 불러오기',
        'hist.summary': '{preset} · {tone} · {time}',

        'done.title': '메일을 보냈다면, 후속 준비도 가볍게.',
        'done.sub': '무료 브라우저 도구와 2027 플래너가 바쁜 업무일을 돕습니다. Gumroad 가이드는 LAUNCH50으로 50% 할인됩니다.',
        'done.cta1': '무료 프롬프트 빌더 →',
        'done.cta2': 'Gumroad · 50% 할인 →',

        'res.kicker': '02 — 이어서',
        'res.title': '무료로 시작하고, <em>필요하면 차분하게</em> 더하세요.',
        'res.sub': '아래 항목은 모두 지금 실제로 열려 있는 냉수 스튜디오 상품입니다: 무료 노션·Gumroad 스타터, 다른 무료 브라우저 도구, LAUNCH50 50% 할인 Gumroad 가이드(링크에 자동 적용), Amazon 판매 중인 책 2종, 그리고 Share & Save 링크로 연결된 NaengsuStudio Etsy 숍.',
        'res.freeTitle': '무료 스타터',
        'free1.badge': '노션 · 무료',
        'free1.title': '2027 주간 OS — 한국어 Lite',
        'free1.desc': '한 페이지 주간 OS와 AI 프롬프트 3종 — 노션에 바로 복제하는 한국어 맛보기.',
        'free1.cta': '노션에 복제하기',
        'free2.badge': 'Gumroad · $0+',
        'free2.title': '무료 스타터 킷 · 10쪽',
        'free2.desc': '플래너와 프롬프트 팩 맛보기 — $0+로 받아 두세요.',
        'free2.cta': '무료로 받기',
        'free3.badge': '무료 툴 01 · EN / 한',
        'free3.title': '2027 AI 프롬프트 빌더 & 주간 체크리스트',
        'free3.desc': '첫 번째 무료 브라우저 도구: 업무 프롬프트를 조립하고 주간 집중 시트를 인쇄합니다.',
        'free3.cta': '무료 도구 열기',
        'free4.badge': '무료 툴 02 · EN / 한',
        'free4.title': '2027 습관·목표 트래커 — A4 PDF',
        'free4.desc': '주간·월간·12주 습관 시트, 실시간 A4 미리보기와 JSON·CSV 내보내기.',
        'free4.cta': '무료 도구 열기',
        'free5.badge': '무료 툴 03 · EN / 한',
        'free5.title': '2027 주간 타임블록 & 회의 3줄 요약',
        'free5.desc': '08:00~20:00 주간 타임블록과 회의 3줄 요약 — 한 장 A4 PDF.',
        'free5.cta': '무료 도구 열기',
        'free6.badge': '허브 · 한곳에',
        'free6.title': '냉수 스튜디오 2027 허브',
        'free6.desc': '무료 도구, 가이드, 플래너, 스토어 링크를 한 페이지에.',
        'free6.cta': '허브 열기',
        'res.paidTitle': '디지털 가이드 & 팩',
        'res.paidPill': '50% 할인',
        'paid.bundleBadge': '최고 가성비 · 6종 전체',
        'paid.bundleSub': '$63 상당 → LAUNCH50으로 $19.50',
        'paid.bundleDesc': 'Minimalist Planner, 30 AI Prompts, Second Brain & Life OS, Executive AI Prompt Bible, 그리고 카와이 플래너 팩 2종 — ZIP 하나로 즉시 다운로드.',
        'paid.bundleCta': '번들 받기',
        'paid.autoShort': '결제 시 자동 적용',
        'paid.get': '받기',
        'paid.allCta': '허브에서 전체 보기 →',
        'paid.planSub': '30쪽 A4 & 아이패드 PDF · 인쇄용',
        'paid.planDesc': '월간 스프레드, 주간·일간 타임블록, 습관 트래커 — 이 시트와 어울리는 1년짜리 동반자.',
        'paid.promptsSub': '38쪽 PDF + 복사용 Markdown',
        'paid.promptsDesc': '이메일·회의·보고·분석·기획·콘텐츠를 위한 복사용 프롬프트 30종.',
        'paid.sbSub': '46쪽 링크형 PDF + 데이터베이스 12종 + 템플릿 12종 · 영문',
        'paid.sbDesc': '목표·프로젝트·회고·트래커 9종을 담은 노션 스타일 라이프 OS.',
        'paid.execSub': '60쪽 PDF + Markdown + CSV · 영문',
        'paid.execDesc': '보고·제안·전략·회의를 위한 임원급 프롬프트 50종.',
        'paid.springSub': '30쪽 A4 플래너 + 투명 PNG 스티커 18종',
        'paid.springDesc': 'GoodNotes·인쇄용 2027 시즌 플래너 — 1~6월 스프레드와 수채화 스티커 18종.',
        'paid.bgSub': 'JPG 배경 50종 · 16:9 울트라와이드 30 + 정사각 20',
        'paid.bgDesc': '슬라이드·노션 커버·화상 통화용 4K 배경 — 글자 없는 5가지 테마.',
        'paid.auditSub': '16쪽 A4 PDF + CSV 템플릿 3종 · 영문',
        'paid.auditDesc': '16쪽 A4 가계 시스템: 연간 대시보드, 월 예산, 유지·다운그레이드·해지 판정을 내리는 구독 감사, 부업 수입 기록, CSV 템플릿 3종.',
        'paid.mosSub': '16쪽 A4 PDF + CSV 템플릿 3종 + AI 프롬프트 5종 · 영문',
        'paid.mosDesc': '16쪽 A4 회의 시스템: 30일 미팅 감사, 회의 비용 계산기, 타임박스 안건, 결정 로그, 3줄 요약, CSV 템플릿 3종.',
        'res.booksTitle': '책 & 인쇄용 플래너',
        'res.amazonHead': '판매 중 · 2',
        'res.amazonSub': 'Kindle 전자책 · 페이퍼백',
        'book.am1meta': '보고·제안·전략·회의를 위한 프롬프트 50종',
        'book.am2meta': '134쪽 · US Letter 8.5 × 11 · ASIN B0HX4LBDPH',
        'res.viewAmazon': 'Amazon에서 보기',
        'res.etsyHead': '판매 중 · 7',
        'res.etsySub': '인쇄용 PDF 플래너 & 디지털 팩 — Share & Save 링크',
        'book.et1meta': '30쪽 · A4 · 집에서 인쇄하거나 아이패드에',
        'book.et2meta': '16:9 30장 + 1:1 20장 JPG · 상업적 이용 가능',
        'book.et3meta': '투명 스티커 · 1024 px',
        'book.et4meta': '14쪽 · A4 · PDF + CSV 템플릿 3종',
        'res.viewEtsy': 'Etsy에서 보기',
        'res.etsyNote': '같은 숍에 더 많은 플래너와 스티커 팩이 있습니다.',
        'res.viewEtsyShop': 'Etsy 숍 방문하기',
        'band2.title': '위의 모든 것은 무료입니다. 가이드가 운영을 돕습니다.',
        'band2.sub': '1회 구매, 즉시 다운로드 — LAUNCH50으로 50% 할인(이 링크에서 자동 적용).',
        'band2.cta': '허브에서 전체 상품 보기 →',

        'footer.tagline': '차분한 2027 시스템과 실용적인 AI 워크플로 — 한국에서 만듭니다. 무료 마이크로 툴, 노션 템플릿, 차분한 플래너를 한 곳에.',
        'footer.ai': '<strong>AI 제작 고지.</strong> 냉수 스튜디오의 도구·템플릿·글과 이 페이지는 AI 비서(Pickle AI assistant)의 도움으로 초안을 잡고 다듬었으며, 제작자가 방향을 정하고 검토했습니다.',
        'footer.privacy': '기본이 비공개입니다: 작성한 초안과 히스토리는 이 브라우저의 로컬 저장소에만 남습니다. 계정도, 서버도, 추적도 없습니다.',
        'footer.made': '정성과 약간의 AI로 만들었습니다.'
      },

      presets: {
        decline: { name: '일정 거절', blurb: '초대·미팅을 정중히 거절' },
        reschedule: { name: '일정 조율·연기', blurb: '다른 시간으로 옮기기' },
        declineProposal: { name: '제안·견적 거절', blurb: '제안서·견적을 정중히 사양' },
        request: { name: '업무 요청·리마인드', blurb: '부탁하거나 다시 상기' },
        notice: { name: '사내 공지·협조 요청', blurb: '팀 공지와 협조 부탁' },
        thanks: { name: '감사·후속 인사', blurb: '미팅·도움 뒤 감사와 후속' }
      },
      tones: {
        formal: { name: '정중·격식', blurb: '처음 연락·일반 업무용' },
        warm: { name: '부드럽고 친근', blurb: '가까운 동료·오래된 거래처' },
        concise: { name: '간결·직설', blurb: '바쁜 상대, 핵심만' },
        exec: { name: '상사·고객용', blurb: '가장 공손하고 신중하게' }
      },
      rels: {
        client: { name: '고객·거래처' },
        boss: { name: '상사·임원' },
        colleague: { name: '동료·팀' },
        partner: { name: '협력사·외주' },
        candidate: { name: '지원자·후보자' }
      },
      placeholders: {
        content: '[핵심 내용을 입력해 주세요]'
      },
      relNote: {
        client: '평소 협조해 주셔서 감사합니다.',
        boss: '항상 감사드립니다.',
        colleague: '늘 수고 많으십니다.',
        partner: '평소 협업해 주셔서 감사합니다.',
        candidate: ''
      },
      ph: {
        decline: { content: '예: 해당 시간에는 선행 미팅이 잡혀 있어 참석이 어렵습니다.', alt: '예: 12월 26일(토) 오후 2시 이후' },
        reschedule: { content: '예: 12월 24일(목) 오전 10시 미팅을 다음 주로 연기하고 싶습니다.', alt: '예: 12월 29일(화)~30일(수) 오전' },
        declineProposal: { content: '예: 이번 건은 예산 범위를 초과하여 아쉽게도 진행이 어렵습니다.', alt: '예: 1월 중 다음 분기 예산 편성 시' },
        request: { content: '예: 최종 견적서 수정본을 다시 보내 주시면 됩니다.', alt: '예: 12월 26일(금) 오후 3시' },
        notice: { content: '예: 연말 정산용 영수증과 서류 제출을 부탁드립니다.', alt: '예: 12월 31일(목) 오후 5시' },
        thanks: { content: '예: 어제 미팅에서 따뜻하게 맞아 주시고 좋은 조언을 나눠 주셔서 감사합니다.', alt: '예: 제안서는 다음 주 화요일까지 정리해 보내드리겠습니다.' }
      },
      samples: {
        decline: {
          recipient: '박지훈 팀장님', relation: 'client',
          content: '해당 시간에는 선행 미팅이 잡혀 있어 참석이 어렵습니다.',
          alt: '12월 26일(토) 오후 2시 이후', sender: '김민수'
        },
        reschedule: {
          recipient: '박지훈 팀장님', relation: 'client',
          content: '12월 24일(목) 오전 10시 미팅을 다음 주로 연기하고 싶습니다.',
          alt: '12월 29일(화)~30일(수) 오전', sender: '김민수'
        },
        declineProposal: {
          recipient: '최유진 과장님', relation: 'client',
          content: '이번 건은 예산 범위를 초과하여 아쉽게도 진행이 어렵습니다.',
          alt: '1월 중 다음 분기 예산 편성 시', sender: '김민수'
        },
        request: {
          recipient: '이서연 님', relation: 'colleague',
          content: '최종 견적서 수정본을 다시 보내 주시면 됩니다.',
          alt: '12월 26일(금) 오후 3시', sender: '김민수'
        },
        notice: {
          recipient: '팀원 여러분', relation: 'colleague',
          content: '연말 정산용 영수증과 서류 제출을 부탁드립니다.',
          alt: '12월 31일(목) 오후 5시', sender: '김민수'
        },
        thanks: {
          recipient: '박지훈 팀장님', relation: 'client',
          content: '어제 미팅에서 따뜻하게 맞아 주시고 좋은 조언을 나눠 주셔서 감사합니다.',
          alt: '제안서는 다음 주 화요일까지 정리해 보내드리겠습니다.', sender: '김민수'
        }
      },
      subject: {
        decline: {
          formal: { tpl: '[일정 거절] {topic}', fb: '요청하신 미팅 일정 관련 회신드립니다' },
          warm: { tpl: '[일정 거절] {topic}', fb: '요청하신 일정 관련해서 말씀드려요' },
          concise: { tpl: '[일정 거절] {topic}', fb: '미팅 참석이 어렵습니다' },
          exec: { tpl: '[회신] {topic}', fb: '요청하신 일정 건 회신드립니다' }
        },
        reschedule: {
          formal: { tpl: '[일정 조율] {topic}', fb: '미팅 시간을 조정하고 싶습니다' },
          warm: { tpl: '[일정 조율] {topic}', fb: '미팅 시간을 조정하고 싶어요' },
          concise: { tpl: '[일정 조율] {topic}', fb: '미팅 시간 조정 부탁드립니다' },
          exec: { tpl: '[일정 조율] {topic}', fb: '미팅 일정 조정 요청드립니다' }
        },
        declineProposal: {
          formal: { tpl: '[제안 회신] {topic}', fb: '제안서 검토 결과 안내드립니다' },
          warm: { tpl: '[제안 회신] {topic}', fb: '제안서 관련해서 말씀드려요' },
          concise: { tpl: '[제안 회신] {topic}', fb: '제안서 검토 결과' },
          exec: { tpl: '[제안 회신] {topic}', fb: '제안서 검토 결과 회신드립니다' }
        },
        request: {
          formal: { tpl: '[업무 요청] {topic}', fb: '확인 부탁드립니다' },
          warm: { tpl: '[부탁] {topic}', fb: '작은 도움 요청드려요' },
          concise: { tpl: '[업무 요청] {topic}', fb: '확인 후 회신 부탁드립니다' },
          exec: { tpl: '[업무 요청] {topic}', fb: '업무 협조 부탁드립니다' }
        },
        notice: {
          formal: { tpl: '[공지] {topic}', fb: '협조 요청드립니다' },
          warm: { tpl: '[공지] {topic}', fb: '잠깐 확인해 주세요' },
          concise: { tpl: '[공지] {topic}', fb: '아래 내용 확인 부탁드립니다' },
          exec: { tpl: '[공지] {topic}', fb: '전 팀원 확인 부탁드립니다' }
        },
        thanks: {
          formal: { tpl: '감사의 말씀 드립니다', fb: '감사의 말씀 드립니다' },
          warm: { tpl: '감사한 마음 전해드려요!', fb: '감사한 마음 전해드려요!' },
          concise: { tpl: '감사합니다', fb: '감사합니다' },
          exec: { tpl: '[회신] 감사의 말씀 드립니다', fb: '[회신] 감사의 말씀 드립니다' }
        }
      },
      tpl: {
        decline: {
          formal: {
            open: '먼저 초대해 주셔서 감사드립니다.',
            core: '다만, {content} 양해 부탁드립니다.',
            alt: '대안으로 {alt}도 가능합니다. 일정을 다시 맞춰 주시면 감사하겠습니다.',
            close: '번거로우시겠지만 너른 양해 부탁드립니다. 다음 기회에 꼭 뵙겠습니다.'
          },
          warm: {
            open: '초대해 주셔서 정말 감사해요!',
            core: '죄송하지만 {content}',
            alt: '혹시 일정이 바뀔 수 있다면 {alt}도 좋아요. 편하실 때 알려 주세요!',
            close: '아쉽지만 다음에 꼭 뵈어요!'
          },
          concise: {
            open: '초대해 주셔서 감사합니다.',
            core: '{content}',
            alt: '대안으로 {alt} 가능합니다.',
            close: '양해 부탁드립니다. 다음에 뵙겠습니다.'
          },
          exec: {
            open: '바쁘신 중에 좋은 자리로 초대해 주셔서 감사드립니다.',
            core: '송구스럽지만, {content} 너른 양해 부탁드립니다.',
            alt: '일정에 여유가 있으시다면 {alt}도 가능합니다. 검토해 주시면 감사하겠습니다.',
            close: '부득이하게 참석이 어려운 점 다시 한번 양해 부탁드립니다. 다음에 좋은 자리로 다시 뵙겠습니다.'
          }
        },
        reschedule: {
          formal: {
            open: '바쁘신 중에 연락드려 죄송합니다.',
            core: '다가오는 일정과 관련하여, {content}',
            alt: '가능한 시간은 {alt}입니다. 편하신 시간을 알려 주시면 맞추겠습니다.',
            close: '검토 후 회신 부탁드립니다.'
          },
          warm: {
            open: '일정 관련해서 조금 조정이 필요할 것 같아요.',
            core: '{content} 혹시 가능하실까요?',
            alt: '저는 {alt} 편해요. 다른 시간대도 괜찮으니 편하게 말씀해 주세요!',
            close: '번거롭게 해서 미안해요. 좋은 시간으로 맞춰 봐요!'
          },
          concise: {
            open: '일정 조정 부탁드립니다.',
            core: '{content}',
            alt: '가능 시간: {alt}',
            close: '편하신 시간 회신 부탁드립니다.'
          },
          exec: {
            open: '바쁘신 중에 실례를 무릅쓰고 연락드립니다.',
            core: '다음과 같이 일정 조정을 요청드리고자 합니다. {content}',
            alt: '가능한 일정은 {alt}입니다. 어려우시면 다른 대안도 말씀해 주시면 맞추겠습니다.',
            close: '불편을 끼쳐드려 송구스럽습니다. 검토해 주시면 감사하겠습니다.'
          }
        },
        declineProposal: {
          formal: {
            open: '보내 주신 제안서와 견적서는 세심하게 검토했습니다.',
            core: '검토 결과, {content}',
            alt: '다만, {alt} 다시 논의드릴 수 있습니다.',
            close: '좋은 제안을 주셨음에도 아쉬운 결정을 드리게 되어 죄송합니다. 다음 기회에 함께할 수 있기를 기대하겠습니다.'
          },
          warm: {
            open: '제안서 잘 받아 보았어요! 정성스럽게 준비해 주셔서 감사합니다.',
            core: '여러모로 검토해 보았는데, {content}',
            alt: '혹시 {alt} 다시 이야기해 볼 수 있을까요?',
            close: '좋은 제안 주셨는데 함께하지 못하게 되어 정말 아쉬워요. 다음에 좋은 기회로 꼭 연결되고 싶습니다!'
          },
          concise: {
            open: '제안서 검토했습니다.',
            core: '검토 결과, {content}',
            alt: '재검토 시점: {alt}',
            close: '좋은 제안 감사합니다. 다음 기회에 뵙겠습니다.'
          },
          exec: {
            open: '제안서와 견적서를 보내 주셔서 감사드립니다. 내부 검토를 충실히 진행하였습니다.',
            core: '검토 결과, {content}',
            alt: '향후 {alt} 재논의가 가능할 것으로 보입니다.',
            close: '좋은 제안에 힘써 주신 점 감사드리며, 아쉽게도 이번에는 함께하지 못하게 된 점 송구스럽습니다.'
          }
        },
        request: {
          formal: {
            open: '바쁘신 중에 연락드려 죄송합니다.',
            openRemind: '앞서 보내드린 내용과 관련하여 다시 한번 말씀드립니다.',
            core: '{content}',
            alt: '처리 기한은 {alt}입니다. 일정이 어려우시면 미리 알려 주시면 조정하겠습니다.',
            close: '도움이 필요하시면 편하게 말씀해 주세요.'
          },
          warm: {
            open: '바쁠 텐데 잠깐 부탁드릴 게 있어서 연락드려요!',
            openRemind: '혹시 놓치셨을까 봐 다시 한번 연락드려요!',
            core: '{content}',
            alt: '기한은 {alt}까지예요. 어려우면 편하게 말씀해 주세요!',
            close: '항상 도와줘서 고마워요. 천천히 확인해 주세요!'
          },
          concise: {
            open: '업무 요청드립니다.',
            openRemind: '리마인드 드립니다.',
            core: '{content}',
            alt: '기한: {alt}',
            close: '확인 후 회신 부탁드립니다.'
          },
          exec: {
            open: '바쁘신 중에 실례를 무릅쓰고 연락드립니다.',
            openRemind: '바쁘신 중에 송구스럽지만, 앞서 말씀드린 건과 관련하여 다시 한번 연락드립니다.',
            core: '업무 부탁드릴 사항이 있어 다음과 같이 요청드립니다. {content}',
            alt: '처리 기한은 {alt}입니다. 일정이 어려우시면 말씀해 주시면 조정하겠습니다.',
            close: '번거롭게 해 드려 송구스럽습니다.'
          }
        },
        notice: {
          formal: {
            open: '팀 운영과 관련하여 아래와 같이 공지드립니다.',
            core: '{content}',
            alt: '기한은 {alt}입니다. 부득이하게 어려우신 분은 미리 말씀해 주시기 바랍니다.',
            close: '원활한 진행을 위해 여러분의 너른 협조 부탁드립니다.'
          },
          warm: {
            open: '여러분께 잠깐 공유드릴 내용이 있어요!',
            core: '{content}',
            alt: '기한은 {alt}까지예요. 혹시 어려운 부분이 있으면 편하게 말씀해 주세요!',
            close: '모두 바쁘시겠지만 조금만 신경 써 주시면 큰 도움이 될 것 같아요!'
          },
          concise: {
            open: '아래와 같이 공지드립니다.',
            core: '{content}',
            alt: '기한: {alt}',
            close: '확인 후 협조 부탁드립니다.'
          },
          exec: {
            open: '다음과 같이 공지드립니다.',
            core: '{content}',
            alt: '기한은 {alt}입니다. 사정이 있으신 분은 미리 말씀해 주시기 바랍니다.',
            close: '팀 전체의 원활한 진행을 위해 적극적인 협조 부탁드립니다.'
          }
        },
        thanks: {
          formal: {
            open: '먼저 바쁘신 시간 내어 주셔서 감사드립니다.',
            core: '{content}',
            alt: '{alt}',
            close: '앞으로도 좋은 인연으로 이어가길 기대하겠습니다.'
          },
          warm: {
            open: '정말 좋은 시간이었어요!',
            core: '{content}',
            alt: '참고로 {alt}',
            close: '다음에도 편하게 연락드릴게요!'
          },
          concise: {
            open: '짧게 감사 말씀드립니다.',
            core: '{content}',
            alt: '{alt}',
            close: '앞으로도 잘 부탁드립니다.'
          },
          exec: {
            open: '먼저 소중한 시간 내어 주셔서 감사드립니다.',
            core: '{content}',
            alt: '아울러, {alt}',
            close: '앞으로의 협업을 기대하겠습니다.'
          }
        }
      }
    }
  };

  /* ============================================================
   *  Small helpers
   * ============================================================ */
  function trimStr(v) { return (v == null ? '' : String(v)).trim(); }

  function sentence(s) {
    s = trimStr(s);
    if (!s) return '';
    if (/[.!?。！？…]$/.test(s)) return s;
    return s + '.';
  }

  function stripEndPunct(s) {
    return trimStr(s).replace(/[.。]+$/, '');
  }

  function makeTopic(raw, lang) {
    if (!raw) return '';
    var s = raw.replace(/\s+/g, ' ').trim();
    var m = s.match(/^[^.!?。？！]*[.!?。？！]?/);
    if (m && m[0]) s = m[0];
    s = stripEndPunct(s);
    var max = lang === 'ko' ? 34 : 56;
    if (s.length > max) {
      var cut = s.slice(0, max - 1);
      var sp = cut.lastIndexOf(' ');
      if (sp > max * 0.5) cut = cut.slice(0, sp);
      s = cut.trim() + '…';
    }
    if (lang !== 'ko' && s) s = s.charAt(0).toUpperCase() + s.slice(1);
    return s;
  }

  function koName(r) {
    r = trimStr(r);
    if (!r) return '';
    if (/님$/.test(r) || /여러분$/.test(r) || /께$/.test(r)) return r;
    return r + '님';
  }

  function greeting(lang, tone, recipient, rel) {
    var r = trimStr(recipient);
    if (lang === 'ko') {
      var n = r ? koName(r) : ((rel === 'client' || rel === 'partner') ? '담당자님' : '');
      if (tone === 'formal') return (n ? n + ', ' : '') + '안녕하세요.';
      if (tone === 'warm') return (n ? n + ', ' : '') + '안녕하세요!';
      if (tone === 'concise') return n ? n + ',' : '안녕하세요.';
      return n ? n + '께,' : '안녕하세요.';
    }
    var en = r.replace(/[.,]+$/, '');
    if (tone === 'warm') return en ? 'Hi ' + en + ',' : 'Hi there,';
    if (tone === 'concise') return en ? 'Hi ' + en + ',' : 'Hi,';
    if (en) return 'Dear ' + en + ',';
    if (rel === 'client' || rel === 'partner') return 'Dear Sir or Madam,';
    if (rel === 'candidate') return 'Dear Hiring Manager,';
    return 'Hello,';
  }

  function signoff(lang, tone, sender) {
    var s = trimStr(sender);
    if (lang === 'ko') {
      var word = tone === 'warm' ? '감사합니다!' : (tone === 'exec' ? '감사드립니다.' : '감사합니다.');
      if (!s) return word;
      if (/(드림|올림)$/.test(s)) return word + '\n' + s;
      return word + '\n' + s + ' 드림';
    }
    var enWord = tone === 'formal' ? 'Best regards,'
      : tone === 'warm' ? 'Best,'
      : tone === 'concise' ? 'Thanks,'
      : 'Kind regards,';
    return s ? enWord + '\n' + s : enWord;
  }

  /* ============================================================
   *  Generator
   * ============================================================ */
  function buildEmail(st) {
    var lang = (st.lang === 'ko') ? 'ko' : 'en';
    var d = DICT[lang];
    var P = PRESETS.indexOf(st.preset) >= 0 ? st.preset : 'decline';
    var T = TONES.indexOf(st.tone) >= 0 ? st.tone : 'formal';
    var rel = RELS.indexOf(st.relation) >= 0 ? st.relation : 'client';

    var t = d.tpl[P][T];
    var contentRaw = trimStr(st.content);
    var contentUsed = contentRaw || d.placeholders.content;
    var altRaw = trimStr(st.alt);
    var sender = trimStr(st.sender);
    var recipient = trimStr(st.recipient);

    var subjT = d.subject[P][T];
    var topic = makeTopic(contentRaw, lang);
    var subject = subjT.tpl.indexOf('{topic}') >= 0
      ? subjT.tpl.replace('{topic}', topic || subjT.fb)
      : subjT.tpl;

    var paras = [];
    paras.push(greeting(lang, T, recipient, rel));

    var lead = [];
    if ((P === 'request' || P === 'notice') && (T === 'formal' || T === 'exec') && d.relNote[rel]) {
      lead.push(d.relNote[rel]);
    }
    var open = (P === 'request' && st.remind && t.openRemind) ? t.openRemind : t.open;
    if (open) lead.push(open);
    if (lead.length) paras.push(lead.join(' '));

    paras.push(t.core.replace('{content}', sentence(contentUsed)));

    if (altRaw && t.alt) {
      var altTpl = t.alt;
      var outAlt;
      if (/\{alt\}$/.test(altTpl)) {
        outAlt = altTpl.replace('{alt}', sentence(altRaw));
      } else {
        outAlt = altTpl.replace('{alt}', stripEndPunct(altRaw));
      }
      paras.push(outAlt);
    }

    paras.push(t.close);
    paras.push(signoff(lang, T, sender));

    return {
      lang: lang,
      preset: P,
      tone: T,
      relation: rel,
      subject: subject,
      paragraphs: paras,
      body: paras.join('\n\n'),
      chars: subject.length + paras.join('').length,
      paras: paras.length,
      readSec: Math.max(3, Math.ceil((subject.length + paras.join('').length) / (lang === 'ko' ? 12 : 15)))
    };
  }

  /* ============================================================
   *  State
   * ============================================================ */
  var state = {
    lang: 'en',
    preset: 'decline',
    tone: 'formal',
    relation: 'client',
    recipient: '',
    content: '',
    alt: '',
    sender: '',
    remind: false,
    usingSample: false,
    history: []
  };

  var currentOut = null;
  var historyTimer = null;
  var suppressHistory = false;
  var toastTimer = null;

  function detectLang() {
    try {
      var q = (location.search.match(/[?&]lang=(ko|en)\b/i) || [])[1];
      if (q) return q.toLowerCase();
    } catch (e) { /* ignore */ }
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function loadSample(lang) {
    var d = DICT[lang];
    var s = d.samples[state.preset] || d.samples.decline;
    state.relation = s.relation;
    state.recipient = s.recipient;
    state.content = s.content;
    state.alt = s.alt;
    state.sender = s.sender;
    state.remind = false;
    state.usingSample = true;
  }

  function loadState() {
    var raw = null;
    try { raw = localStorage.getItem(LS_KEY); } catch (e) { raw = null; }
    if (!raw) return false;
    try {
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object') return false;
      if (o.lang === 'ko' || o.lang === 'en') state.lang = o.lang;
      if (PRESETS.indexOf(o.preset) >= 0) state.preset = o.preset;
      if (TONES.indexOf(o.tone) >= 0) state.tone = o.tone;
      if (RELS.indexOf(o.relation) >= 0) state.relation = o.relation;
      state.recipient = trimStr(o.recipient);
      state.content = trimStr(o.content);
      state.alt = trimStr(o.alt);
      state.sender = trimStr(o.sender);
      state.remind = !!o.remind;
      state.usingSample = !!o.usingSample;
      state.history = Array.isArray(o.history) ? o.history.slice(0, MAX_HISTORY) : [];
      return true;
    } catch (e) { return false; }
  }

  function saveState() {
    try {
      var copy = {
        lang: state.lang, preset: state.preset, tone: state.tone, relation: state.relation,
        recipient: state.recipient, content: state.content, alt: state.alt, sender: state.sender,
        remind: state.remind, usingSample: state.usingSample, history: state.history
      };
      localStorage.setItem(LS_KEY, JSON.stringify(copy));
    } catch (e) { /* storage may be blocked */ }
    markSaved();
  }

  function markSaved() {
    var now = new Date();
    var hh = ('0' + now.getHours()).slice(-2);
    var mm = ('0' + now.getMinutes()).slice(-2);
    var ui = DICT[state.lang].ui;
    var txt = ui['ed.savedAt'].replace('{time}', hh + ':' + mm);
    ['#saveText', '#saveText2'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.textContent = txt;
    });
  }

  function scheduleHistory() {
    if (historyTimer) clearTimeout(historyTimer);
    historyTimer = setTimeout(function () {
      historyTimer = null;
      addHistory(false);
    }, HISTORY_DELAY);
  }

  function addHistory(force) {
    if (suppressHistory) return;
    if (!currentOut) return;
    if (!trimStr(state.content)) return;
    var h = state.history;
    if (h.length && h[0].subject === currentOut.subject && h[0].body === currentOut.body && h[0].lang === state.lang) {
      h[0].ts = Date.now();
      renderHistory();
      saveState();
      return;
    }
    var entry = {
      ts: Date.now(),
      lang: state.lang,
      preset: state.preset,
      tone: state.tone,
      relation: state.relation,
      recipient: state.recipient,
      content: state.content,
      alt: state.alt,
      sender: state.sender,
      remind: state.remind,
      subject: currentOut.subject,
      body: currentOut.body
    };
    h.unshift(entry);
    if (h.length > MAX_HISTORY) h.length = MAX_HISTORY;
    renderHistory();
    saveState();
  }

  /* ============================================================
   *  i18n application
   * ============================================================ */
  function applyLang() {
    var lang = state.lang;
    var ui = DICT[lang].ui;
    document.documentElement.lang = lang;
    document.title = ui['meta.title'];
    var md = $('#metaDesc');
    if (md) md.setAttribute('content', ui['meta.desc']);

    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (ui[k] != null) el.textContent = ui[k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (ui[k] != null) el.innerHTML = ui[k];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (ui[k] != null) el.setAttribute('placeholder', ui[k]);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (ui[k] != null) el.setAttribute('aria-label', ui[k]);
    });
    $$('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    // relationship options
    var sel = $('#relationSelect');
    if (sel) {
      var cur = state.relation;
      var rels = DICT[lang].rels;
      sel.innerHTML = '';
      RELS.forEach(function (r) {
        var opt = document.createElement('option');
        opt.value = r;
        opt.textContent = rels[r].name;
        if (r === cur) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.value = cur;
    }

    // preset + tone tile labels
    $$('[data-preset]').forEach(function (b) {
      var p = b.getAttribute('data-preset');
      var pd = DICT[lang].presets[p];
      if (!pd) return;
      var n = b.querySelector('.p-name'); if (n) n.textContent = pd.name;
      var bl = b.querySelector('.p-blurb'); if (bl) bl.textContent = pd.blurb;
      b.setAttribute('aria-label', pd.name + ' — ' + pd.blurb);
    });
    $$('[data-tone]').forEach(function (b) {
      var t = b.getAttribute('data-tone');
      var td = DICT[lang].tones[t];
      if (!td) return;
      var n2 = b.querySelector('.t-name'); if (n2) n2.textContent = td.name;
      var bl2 = b.querySelector('.t-blurb'); if (bl2) bl2.textContent = td.blurb;
      b.setAttribute('aria-label', td.name + ' — ' + td.blurb);
    });
  }

  /* ============================================================
   *  Render
   * ============================================================ */
  function render() {
    var d = DICT[state.lang];
    var ui = d.ui;

    // reflect state into controls
    var recipientInput = $('#recipientInput');
    if (recipientInput && document.activeElement !== recipientInput) recipientInput.value = state.recipient;
    var contentInput = $('#contentInput');
    if (contentInput && document.activeElement !== contentInput) contentInput.value = state.content;
    var altInput = $('#altInput');
    if (altInput && document.activeElement !== altInput) altInput.value = state.alt;
    var senderInput = $('#senderInput');
    if (senderInput && document.activeElement !== senderInput) senderInput.value = state.sender;
    var sel = $('#relationSelect');
    if (sel && sel.value !== state.relation) sel.value = state.relation;

    var remindRow = $('#remindRow');
    if (remindRow) remindRow.hidden = state.preset !== 'request';
    var remindInput = $('#remindInput');
    if (remindInput) remindInput.checked = !!state.remind;

    if (contentInput) contentInput.setAttribute('placeholder', d.ph[state.preset].content);
    if (altInput) altInput.setAttribute('placeholder', d.ph[state.preset].alt);

    $$('[data-preset]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === state.preset ? 'true' : 'false');
    });
    $$('[data-tone]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-tone') === state.tone ? 'true' : 'false');
    });

    // generate
    currentOut = buildEmail(state);
    var out = currentOut;

    var outSubject = $('#outSubject');
    if (outSubject) {
      outSubject.textContent = out.subject;
      outSubject.classList.toggle('is-placeholder', !trimStr(state.content));
    }
    var outTo = $('#outTo');
    if (outTo) outTo.textContent = trimStr(state.recipient) || ui['sheet.none'];
    var outFrom = $('#outFrom');
    if (outFrom) outFrom.textContent = trimStr(state.sender) || ui['sheet.none'];
    var outRel = $('#outRel');
    if (outRel) outRel.textContent = d.rels[state.relation].name;

    var lp = $('#letterPreset'); if (lp) lp.textContent = d.presets[state.preset].name;
    var lt = $('#letterTone'); if (lt) lt.textContent = d.tones[state.tone].name;

    var body = $('#outBody');
    if (body) {
      body.innerHTML = '';
      out.paragraphs.forEach(function (txt, i) {
        var p = document.createElement('p');
        p.textContent = txt;
        if (i === out.paragraphs.length - 1) p.className = 'sign';
        body.appendChild(p);
      });
    }

    // preview meta
    var meta = $('#previewMeta');
    if (meta) {
      meta.innerHTML = '<strong></strong> · <span class="pm-tone"></span> · <span class="pm-count"></span>';
      meta.children[0].textContent = d.presets[state.preset].name;
      meta.children[1].textContent = d.tones[state.tone].name;
      meta.children[2].textContent = state.lang === 'ko' ? (out.chars + '자') : (out.chars + ' chars');
    }

    // stats
    var sc = $('#statChars'); if (sc) sc.textContent = String(out.chars);
    var sp = $('#statParas'); if (sp) sp.textContent = String(out.paras);
    var sr = $('#statRead'); if (sr) sr.textContent = String(out.readSec);

    // tab title / aria stays
    renderHistory();
  }

  function fmtRelTime(ts) {
    var diff = Date.now() - ts;
    if (diff < 60000) return state.lang === 'ko' ? '방금' : 'just now';
    var mins = Math.floor(diff / 60000);
    if (mins < 60) return state.lang === 'ko' ? (mins + '분 전') : (mins + 'm ago');
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return state.lang === 'ko' ? (hrs + '시간 전') : (hrs + 'h ago');
    var dt = new Date(ts);
    return (dt.getMonth() + 1) + '/' + dt.getDate();
  }

  function renderHistory() {
    var list = $('#histList');
    if (!list) return;
    var d = DICT[state.lang];
    var ui = d.ui;
    list.innerHTML = '';
    if (!state.history.length) {
      var empty = document.createElement('p');
      empty.className = 'hist-empty';
      empty.textContent = ui['hist.empty'];
      list.appendChild(empty);
      return;
    }
    state.history.forEach(function (item, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hist-item';
      btn.setAttribute('data-index', String(idx));
      btn.setAttribute('aria-label', ui['hist.use'] + ': ' + item.subject);
      var top = document.createElement('span');
      top.className = 'hist-top';
      var subj = document.createElement('span');
      subj.className = 'hist-subj';
      subj.textContent = item.subject;
      var time = document.createElement('span');
      time.className = 'hist-time';
      time.textContent = fmtRelTime(item.ts);
      top.appendChild(subj);
      top.appendChild(time);
      var meta = document.createElement('span');
      meta.className = 'hist-meta';
      var pname = (DICT[item.lang] || d).presets[item.preset] ? (DICT[item.lang] || d).presets[item.preset].name : item.preset;
      var tname = (DICT[item.lang] || d).tones[item.tone] ? (DICT[item.lang] || d).tones[item.tone].name : item.tone;
      meta.textContent = ui['hist.summary'].replace('{preset}', pname).replace('{tone}', tname).replace('{time}', '');
      btn.appendChild(top);
      btn.appendChild(meta);
      var snip = document.createElement('span');
      snip.className = 'hist-snip';
      var parts = (item.body || '').split('\n\n');
      snip.textContent = trimStr(parts[1] || parts[0] || '');
      btn.appendChild(snip);
      list.appendChild(btn);
    });
  }

  /* ============================================================
   *  Toast / copy / export
   * ============================================================ */
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyText(text, okKey) {
    var ui = DICT[state.lang].ui;
    var ok = function () { toast(ui[okKey]); addHistory(true); };
    var fail = function () {
      if (fallbackCopy(text)) ok();
      else toast(ui['toast.copyFail']);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fail);
    } else {
      fail();
    }
  }

  function copyAll() {
    if (!currentOut) return;
    copyText(currentOut.subject + '\n\n' + currentOut.body, 'toast.copyAll');
  }

  function copyBody() {
    if (!currentOut) return;
    copyText(currentOut.body, 'toast.copyBody');
  }

  function exportJson() {
    if (!currentOut) return;
    var out = currentOut;
    var payload = {
      tool: 'work-email-builder',
      version: 1,
      exportedAt: new Date().toISOString(),
      language: state.lang,
      preset: state.preset,
      tone: state.tone,
      fields: {
        recipient: state.recipient,
        relationship: state.relation,
        keyMessage: state.content,
        alternativeOrDeadline: state.alt,
        sender: state.sender,
        reminder: !!state.remind
      },
      result: {
        subject: out.subject,
        body: out.body,
        paragraphs: out.paragraphs,
        characters: out.chars,
        readSeconds: out.readSec
      },
      history: state.history
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var dt = new Date();
    var ymd = dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2);
    a.href = url;
    a.download = 'work-email-' + state.preset + '-' + ymd + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    toast(DICT[state.lang].ui['toast.export']);
  }

  /* ============================================================
   *  Events
   * ============================================================ */
  function setField(key, value) {
    state[key] = value;
    state.usingSample = false;
    saveState();
    render();
    scheduleHistory();
  }

  function init() {
    var hadSaved = loadState();
    if (!hadSaved) {
      state.lang = detectLang();
      loadSample(state.lang);
      suppressHistory = true;
    } else {
      // URL ?lang= overrides the saved language
      try {
        var q = (location.search.match(/[?&]lang=(ko|en)\b/i) || [])[1];
        if (q && q.toLowerCase() !== state.lang) {
          state.lang = q.toLowerCase();
          if (state.usingSample) loadSample(state.lang);
        }
      } catch (e) { /* ignore */ }
    }

    applyLang();
    render();
    markSaved();

    // presets
    $$('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-preset');
        if (PRESETS.indexOf(p) < 0) return;
        state.preset = p;
        state.remind = false;
        if (state.usingSample) loadSample(state.lang);
        saveState();
        render();
        scheduleHistory();
      });
    });

    // tones
    $$('[data-tone]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.getAttribute('data-tone');
        if (TONES.indexOf(t) < 0) return;
        state.tone = t;
        saveState();
        render();
        scheduleHistory();
      });
    });

    // fields
    var recipientInput = $('#recipientInput');
    if (recipientInput) recipientInput.addEventListener('input', function () { setField('recipient', recipientInput.value); });
    var contentInput = $('#contentInput');
    if (contentInput) contentInput.addEventListener('input', function () { setField('content', contentInput.value); });
    var altInput = $('#altInput');
    if (altInput) altInput.addEventListener('input', function () { setField('alt', altInput.value); });
    var senderInput = $('#senderInput');
    if (senderInput) senderInput.addEventListener('input', function () { setField('sender', senderInput.value); });
    var sel = $('#relationSelect');
    if (sel) sel.addEventListener('change', function () { setField('relation', sel.value); });
    var remindInput = $('#remindInput');
    if (remindInput) remindInput.addEventListener('change', function () {
      state.remind = remindInput.checked;
      state.usingSample = false;
      saveState();
      render();
      scheduleHistory();
    });

    // buttons
    var sampleBtn = $('#sampleBtn');
    if (sampleBtn) sampleBtn.addEventListener('click', function () {
      loadSample(state.lang);
      saveState();
      render();
      toast(DICT[state.lang].ui['ed.sampleToast']);
      scheduleHistory();
    });
    var resetBtn = $('#resetBtn');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      var ui = DICT[state.lang].ui;
      if (!window.confirm(ui['ed.resetAsk'])) return;
      state.recipient = '';
      state.content = '';
      state.alt = '';
      state.sender = '';
      state.remind = false;
      state.usingSample = false;
      saveState();
      render();
      toast(ui['ed.resetToast']);
    });

    var copyAllBtn = $('#copyAllBtn');
    if (copyAllBtn) copyAllBtn.addEventListener('click', copyAll);
    var copyBodyBtn = $('#copyBodyBtn');
    if (copyBodyBtn) copyBodyBtn.addEventListener('click', copyBody);
    var exportBtn = $('#exportJsonBtn');
    if (exportBtn) exportBtn.addEventListener('click', exportJson);
    var printBtn = $('#printBtn');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    var heroPrintBtn = $('#heroPrintBtn');
    if (heroPrintBtn) heroPrintBtn.addEventListener('click', function () { window.print(); });

    // language toggle
    $$('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l !== 'ko' && l !== 'en') return;
        if (l === state.lang) return;
        state.lang = l;
        if (state.usingSample) loadSample(l);
        applyLang();
        saveState();
        render();
        scheduleHistory();
      });
    });

    // history clicks
    var histList = $('#histList');
    if (histList) histList.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.hist-item') : null;
      if (!btn) return;
      var idx = parseInt(btn.getAttribute('data-index'), 10);
      var item = state.history[idx];
      if (!item) return;
      suppressHistory = true;
      state.lang = item.lang === 'ko' ? 'ko' : 'en';
      state.preset = PRESETS.indexOf(item.preset) >= 0 ? item.preset : 'decline';
      state.tone = TONES.indexOf(item.tone) >= 0 ? item.tone : 'formal';
      state.relation = RELS.indexOf(item.relation) >= 0 ? item.relation : 'client';
      state.recipient = trimStr(item.recipient);
      state.content = trimStr(item.content);
      state.alt = trimStr(item.alt);
      state.sender = trimStr(item.sender);
      state.remind = !!item.remind;
      state.usingSample = false;
      applyLang();
      saveState();
      render();
      toast(DICT[state.lang].ui['toast.history']);
      setTimeout(function () { suppressHistory = false; }, 0);
    });
    var histClear = $('#histClearBtn');
    if (histClear) histClear.addEventListener('click', function () {
      state.history = [];
      renderHistory();
      saveState();
      toast(DICT[state.lang].ui['toast.histClear']);
    });

    // release the initial suppression after the first paint
    setTimeout(function () { suppressHistory = false; }, 0);

    // keep relative times fresh
    setInterval(function () { if (state.history.length) renderHistory(); }, 60000);
  }

  document.addEventListener('DOMContentLoaded', init);

  /* Read-only handle for QA (generation check in the live browser). */
  try { window.NaengsuWE4 = { DICT: DICT, buildEmail: buildEmail }; } catch (e) { /* ignore */ }
})();
