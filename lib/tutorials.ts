export interface TutorialStep {
  title: string;
  text: string;
  tip?: string;
}

export interface TutorialFaq {
  q: string;
  a: string;
}

export interface TutorialLink {
  href: string;
  label: string;
}

export interface SectionTutorialData {
  id: string;
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  estimatedTime: string;
  steps: TutorialStep[];
  faqs: TutorialFaq[];
  guideHref?: string;
  guideLabel?: string;
  related: TutorialLink[];
}

export const SECTION_TUTORIALS: Record<string, SectionTutorialData> = {
  studio: {
    id: 'studio',
    path: '/studio/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Create a Custom Zipper Lock Screen in the Studio',
    intro:
      'Follow these five steps to turn any photo or preset background into a high-resolution zipper lock screen wallpaper for Android or iPhone — directly in your browser.',
    estimatedTime: 'PT2M',
    steps: [
      {
        title: 'Choose or upload your background photo',
        text: 'Open the Photo tab in the Studio. Click Upload Photo to pick an image from your phone or computer (processed locally, never uploaded), or select one of the built-in backgrounds. Pinch or drag on the phone preview to position your subject, and use Zoom, Rotate, Darken, and Blur so the zipper stands out cleanly.',
        tip: 'If your photo has a face in the centre, shift the image slightly to one side or move the zipper offset so the teeth do not slice across the subject.',
      },
      {
        title: 'Pick your metallic zipper finish, teeth, and puller',
        text: 'Switch to the Zipper tab. Choose from 12 metallic finishes (Gold, Silver, Rose Gold, Black Nickel, Violet, Gunmetal, Pearl White, Baby Pink, Ruby, Emerald, Sapphire, or Holographic), 17 interlocking teeth shapes, and 22 custom pullers such as Heart Padlock, Butterfly, Crown, Diamond, or Teddy.',
      },
      {
        title: 'Position the zipper and set the unzip amount',
        text: 'Adjust the Zipper Size, Horizontal/Vertical orientation, Puller Start position, and Tape colour. Drag the Puller slider or pull directly on the phone preview to decide whether your exported wallpaper looks zipped shut or partially unzipped.',
      },
      {
        title: 'Add a lock screen clock, date, or custom text',
        text: 'Open the Clock & Text tab. Enable or disable the built-in clock, choose from five typography styles, match the metallic colour, and switch between English and Persian dates. You can also add your name or a short quote below the clock.',
        tip: 'Because Android and iOS draw their own system clock on the lock screen, turn off "Show clock" before exporting if you want to avoid seeing two clocks.',
      },
      {
        title: 'Export at your phone’s native resolution',
        text: 'Go to the Download tab, select your exact device model (Android FHD+, QHD+, iPhone, iPad, or custom size), pick PNG or JPEG, and click Download Wallpaper. You can also click Save to Projects to keep an editable copy in your browser.',
      },
    ],
    faqs: [
      {
        q: 'Are my photos uploaded to a server when I use the Studio?',
        a: 'No. All photo editing, cropping, filters, and canvas rendering happen 100% locally inside your browser on your own device.',
      },
      {
        q: 'How do I prevent the iPhone or Android system clock from covering my zipper puller?',
        a: 'In the Zipper tab, lower the Puller Start slider so the slider rests below the top 20% of the screen, or shift the zipper horizontally left or right.',
      },
      {
        q: 'Can I save my design and edit it again later?',
        a: 'Yes. Use Save to Projects in the Studio toolbar to store the full editable project in your browser’s local storage and reopen it anytime from My Projects.',
      },
    ],
    guideHref: '/guides/how-to-use-zipperlock-studio/',
    guideLabel: 'Read the complete ZipperLock Studio guide',
    related: [
      { href: '/themes/', label: 'Browse ready-made zipper themes' },
      { href: '/guides/set-lock-screen-wallpaper-android/', label: 'How to set lock screen on Android' },
      { href: '/guides/set-lock-screen-wallpaper-iphone/', label: 'How to set lock screen on iPhone' },
    ],
  },

  themes: {
    id: 'themes',
    path: '/themes/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Customise and Apply a Zipper Lock Screen Theme',
    intro:
      'Themes pair a curated AI or studio wallpaper with a matched metallic zipper finish, teeth geometry, puller charm, and clock style. Here is how to pick and personalise one in under a minute.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Filter themes by collection',
        text: 'Use the category chips at the top of the Theme Library (such as Kawaii & Aesthetic, Luxury & Diamond, Cyber & Neon, Dark & Gothic, or Steel & Racing) to narrow down the 47+ complete themes.',
      },
      {
        title: 'Inspect the matched zipper and puller details',
        text: 'Each theme card previews the exact combination of background art, zipper metal finish, teeth style, and clock layout. Scroll through the cards to compare how light or dark backgrounds contrast with each metal.',
      },
      {
        title: 'Click Customize to load the theme into the Studio',
        text: 'Tap Customize on any theme card. ZipperLock opens the Studio with that theme’s wallpaper, zipper finish, teeth, puller, and clock pre-loaded and ready to tweak.',
      },
      {
        title: 'Swap the photo or fine-tune colours and export',
        text: 'Keep the theme wallpaper as-is or upload your own photo in the Photo tab while keeping the theme’s zipper and clock intact. Finally, open the Download tab to export at your exact phone resolution.',
      },
    ],
    faqs: [
      {
        q: 'Can I use a theme’s zipper style with my own personal photo?',
        a: 'Yes. Click Customize on any theme, then open the Photo tab in the Studio and upload your own picture. The theme’s zipper finish, teeth, puller, and clock stay applied.',
      },
      {
        q: 'Why do themes look sharp on any phone screen?',
        a: 'Every theme exports dynamically from the Studio canvas at your chosen device resolution (up to QHD+ and Pro Max sizes), keeping teeth edges and clock typography crisp.',
      },
    ],
    guideHref: '/guides/how-to-customize-zipper-themes/',
    guideLabel: 'Read the full Theme Library guide',
    related: [
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
      { href: '/designs/', label: 'Explore 230+ vector design presets' },
      { href: '/styles/', label: 'Compare all 12 metals & 22 pullers' },
    ],
  },

  designs: {
    id: 'designs',
    path: '/designs/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Browse, Preview, and Edit the Design Library',
    intro:
      'The Design Library contains 230+ procedural vector lock screen artworks organised across 18 categories. Because every artwork is drawn mathematically, you can recolour and export them at any resolution without pixelation.',
    estimatedTime: 'PT2M',
    steps: [
      {
        title: 'Pick a category or search by keyword',
        text: 'Click any category pill at the top (Love, Football, Cats, Dogs, Anime, Flowers, Galaxy, Gaming, Cars, Dark, Seasonal, and more) or type a keyword in the search bar to filter designs instantly.',
      },
      {
        title: 'Test the live unzip animation in the preview modal',
        text: 'Tap any design card to open its interactive preview. Drag the zipper puller down right inside the popup to see how the artwork splits and reveals the lock screen feel.',
      },
      {
        title: 'Open in Studio to recolour every element',
        text: 'Click Customize in Studio from the preview modal. In the Studio’s Artwork tab, you can change the primary, secondary, and accent colours of the vector illustration as well as swap the zipper metal and puller.',
      },
      {
        title: 'Export or save to My Projects',
        text: 'Select your device resolution on the Download tab and save the crisp PNG or JPEG wallpaper, or store your custom colourway in My Projects.',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between Themes and the Design Library?',
        a: 'Themes feature curated photographic and AI-crafted scenes paired with matching zippers, while the Design Library offers 230+ scalable vector artworks where you can customise individual illustration colours.',
      },
      {
        q: 'Do vector designs lose quality on large tablets or QHD+ phones?',
        a: 'No. Because they are rendered procedurally on canvas at export time, lines, hearts, stars, and zipper teeth remain razor-sharp at every resolution.',
      },
    ],
    guideHref: '/guides/how-to-use-design-library/',
    guideLabel: 'Read the complete Design Library tutorial',
    related: [
      { href: '/themes/', label: 'Browse photo & AI themes' },
      { href: '/simulator/', label: 'Test designs in the Unlock Simulator' },
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
    ],
  },

  simulator: {
    id: 'simulator',
    path: '/simulator/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Use the Interactive Zipper Unlock Simulator',
    intro:
      'Test how your zipper lock screen feels, looks, and sounds before exporting. The Simulator lets you drag the puller in real time with physics, metallic teeth interlocking, sound effects, and haptic vibration.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Drag the puller down past halfway to unzip',
        text: 'Click or touch the zipper puller on the phone screen and drag downward. Watch the teeth separate in a realistic V-shape and release past the halfway mark to trigger the full unlock animation.',
      },
      {
        title: 'Swap metal finishes, teeth shapes, and pullers live',
        text: 'Use the controls beside the phone to switch between Gold, Silver, Rose Gold, Violet, Holographic, and other metals, and compare Classic, Coil, Heart, Diamond, and Neon teeth in motion.',
      },
      {
        title: 'Enable zipper sound effects and vibration',
        text: 'Toggle Sound On to hear realistic synthesised metal, coil, or chunky zipper audio as you drag. On supported Android phones, vibration feedback pulses in sync with the teeth.',
      },
      {
        title: 'Send your favourite combo straight to the Studio',
        text: 'Once you find the metal, teeth, and puller feel you love, click Open in Studio to pair it with your own photo and export your wallpaper.',
      },
    ],
    faqs: [
      {
        q: 'Why can’t a downloaded wallpaper unzip on my real phone lock screen?',
        a: 'Standard phone wallpapers on Android and iPhone are static images. The Simulator lets you enjoy the interactive unzip experience in your browser (or installed PWA), while your exported wallpaper gives your phone the same metallic look with zero battery drain.',
      },
      {
        q: 'Why don’t I hear sound when dragging the zipper?',
        a: 'Make sure your device is not muted and that the Sound toggle in the Simulator controls is switched on. Web browsers require your first tap or drag to unlock audio playback.',
      },
    ],
    guideHref: '/guides/zipper-lock-screen-apps-vs-wallpapers/',
    guideLabel: 'Compare interactive simulators vs static wallpapers',
    related: [
      { href: '/tools/sound-preview/', label: 'Test all zipper sounds in Sound Preview' },
      { href: '/styles/', label: 'Compare all zipper finishes, teeth & pullers' },
      { href: '/studio/', label: 'Build your own wallpaper in Studio' },
    ],
  },

  styles: {
    id: 'styles',
    path: '/styles/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Combine Zipper Finishes, Teeth, and Pullers',
    intro:
      'ZipperLock includes 12 metallic finishes, 17 teeth geometries, and 22 puller charms. Use this page as a visual reference sheet to pick a combination that complements your wallpaper.',
    estimatedTime: 'PT2M',
    steps: [
      {
        title: 'Start by choosing a metal finish that contrasts with your background',
        text: 'Scroll to the 12 Metal Finishes section. Pick Gold or Rose Gold for dark or warm photos, Silver or Gunmetal for cool or neutral tones, Black Nickel for bright backgrounds, and Violet or Holographic for neon themes.',
      },
      {
        title: 'Select a teeth geometry that matches your aesthetic',
        text: 'Browse the 17 Teeth Styles: Classic and Coil offer timeless realism; Diamond, Pearl, and Crystal add luxury sparkle; Heart, Bow, Clover, and Flower fit cute or romantic looks; Neon and Pixel suit gaming screens.',
      },
      {
        title: 'Pick a signature puller charm',
        text: 'Compare all 22 Pullers — from classic tabs and rings to Heart Padlock, Butterfly, Crown, Key, Teddy, Paw, Lightning, and Skull.',
      },
      {
        title: 'Click any style card to launch it in the Studio',
        text: 'Tap Try in Studio under any finish, teeth style, or puller to open the editor with that exact piece pre-selected.',
      },
    ],
    faqs: [
      {
        q: 'Can I mix any metal finish with any teeth style and puller?',
        a: 'Yes! Every metal finish, teeth shape, and puller is rendered with the same multi-stop metallic shading ramp, so all 12 × 17 × 22 combinations work seamlessly together.',
      },
      {
        q: 'How can I create a custom metal colour not listed in the 12 presets?',
        a: 'Open the Zipper Color Studio tool to pick any hex colour and automatically generate a realistic 5-stop metallic highlight and shadow ramp.',
      },
    ],
    guideHref: '/guides/zipper-anatomy-teeth-sliders-pullers/',
    guideLabel: 'Learn about zipper anatomy, teeth & pullers',
    related: [
      { href: '/tools/color-studio/', label: 'Create custom metal colours' },
      { href: '/simulator/', label: 'Test styles in the Unlock Simulator' },
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
    ],
  },

  tools: {
    id: 'tools',
    path: '/tools/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Use ZipperLock’s Free Browser Wallpaper Tools',
    intro:
      'Every utility in the Creative Tools hub runs privately in your browser without uploads or sign-up. Combine these tools to prepare photos before bringing them into the Studio.',
    estimatedTime: 'PT2M',
    steps: [
      {
        title: 'Prepare and clean your source photo',
        text: 'Start with Background Remover if you want to isolate a subject from a plain backdrop, or use Background Effects Studio to generate custom gradients, glows, and textured wallpapers from scratch.',
      },
      {
        title: 'Crop or resize for your exact phone screen',
        text: 'Use Wallpaper Cropper to frame one photo for a single device, or Resolution Converter to batch-export the same wallpaper in Android FHD+, QHD+, iPhone, and iPad sizes at once.',
      },
      {
        title: 'Design custom zipper colours and preview sounds',
        text: 'Open Zipper Color Studio to craft bespoke metallic finishes from any colour, or test audio feedback in Zipper Sound Preview.',
      },
      {
        title: 'Verify lock screen layout before setting it on your phone',
        text: 'Drop your finished image into Device Wallpaper Preview to check how the iOS or Android system clock, camera notch, and bottom shortcuts sit over your design.',
      },
    ],
    faqs: [
      {
        q: 'Do I need to install anything to use these tools?',
        a: 'No. Every tool works directly in Chrome, Safari, Edge, or Firefox on desktop and mobile. You can also install ZipperLock as an offline PWA.',
      },
      {
        q: 'Are there watermarks or resolution limits on exports?',
        a: 'Never. All tools export clean, full-resolution PNG or JPEG files with zero watermarks.',
      },
    ],
    guideHref: '/guides/phone-screen-resolutions-explained/',
    guideLabel: 'Read our guide on phone screen sizes & tools',
    related: [
      { href: '/tools/wallpaper-cropper/', label: 'Open Wallpaper Cropper' },
      { href: '/tools/color-studio/', label: 'Open Zipper Color Studio' },
      { href: '/tools/device-preview/', label: 'Check layout in Device Preview' },
    ],
  },

  projects: {
    id: 'projects',
    path: '/projects/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Save, Manage, and Reopen Your ZipperLock Projects',
    intro:
      'My Projects stores your custom zipper lock screen designs privately in your browser’s local storage so you can revisit, duplicate, or re-export them for a different phone later.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Save a design from the Studio',
        text: 'While editing in the Studio, click Save to Projects. Give your design a memorable name — your background, photo position, zipper settings, and clock layout are all preserved.',
      },
      {
        title: 'Reopen or duplicate any saved project',
        text: 'Visit My Projects from the navigation menu to see thumbnail previews of all your saved designs. Click Open in Studio to continue editing or export at a new resolution.',
      },
      {
        title: 'Keep a backup before clearing browser data',
        text: 'Because projects are stored strictly on your device for privacy, clearing your browser’s site data or using incognito mode will erase saved projects. Export your final wallpapers to your gallery once you are happy with them.',
      },
    ],
    faqs: [
      {
        q: 'Can I access my saved projects on another phone or computer?',
        a: 'Projects are saved locally inside the specific browser on your current device and are not synced to any cloud account.',
      },
      {
        q: 'How many projects can I save?',
        a: 'You can save multiple designs as long as your browser’s local storage has space. Deleting old drafts keeps storage fast and tidy.',
      },
    ],
    guideHref: '/guides/how-to-use-zipperlock-studio/',
    guideLabel: 'Learn more about Studio editing & saving',
    related: [
      { href: '/studio/', label: 'Create a new design in Studio' },
      { href: '/themes/', label: 'Start from a curated theme' },
      { href: '/tools/device-preview/', label: 'Preview saved wallpapers on phones' },
    ],
  },

  'color-studio': {
    id: 'color-studio',
    path: '/tools/color-studio/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Create a Custom Metallic Zipper Colour',
    intro:
      'Turn any hex colour or colour-picker shade into a realistic 5-stop metallic zipper finish with specular highlights, mid-tones, and deep shadows.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Pick your base colour',
        text: 'Click the colour swatch or enter a hex code to choose the core hue you want for your zipper metal.',
      },
      {
        title: 'Inspect the generated metallic ramp',
        text: 'Watch the live preview update all five tonal stops (highlight, light, base, shadow, and edge) on realistic interlocking zipper teeth and slider hardware.',
      },
      {
        title: 'Apply your custom finish in the Studio',
        text: 'Click Use in Studio to open the full lock screen editor with your custom metallic shade ready to pair with any photo.',
      },
    ],
    faqs: [
      {
        q: 'Why does a single flat colour not look like real metal?',
        a: 'Real polished metal reflects bright highlights and dark shadows simultaneously. The Color Studio computes balanced lightness and saturation shifts automatically.',
      },
    ],
    guideHref: '/guides/zipper-anatomy-teeth-sliders-pullers/',
    guideLabel: 'Learn how metallic ramps work on zipper parts',
    related: [
      { href: '/styles/', label: 'Compare the 12 built-in metal finishes' },
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
    ],
  },

  'wallpaper-cropper': {
    id: 'wallpaper-cropper',
    path: '/tools/wallpaper-cropper/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Crop Any Photo to Your Exact Phone Screen Size',
    intro:
      'Avoid ugly automatic zooming or blurry edges by cropping your wallpaper to your phone’s exact pixel dimensions before setting it.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Upload your photo',
        text: 'Click Upload Photo and choose an image from your device. Your photo stays in your browser.',
      },
      {
        title: 'Choose your phone or tablet preset',
        text: 'Select your target screen size (such as Android FHD+ 1080×2400, iPhone 15/16, Pro Max, or iPad).',
      },
      {
        title: 'Drag, zoom, and rotate to frame the shot',
        text: 'Position the most important part of the image inside the crop frame, leaving room at the top for your lock screen clock.',
      },
      {
        title: 'Download the cropped wallpaper',
        text: 'Click Download to save a sharp, native-resolution image ready for your lock screen or the ZipperLock Studio.',
      },
    ],
    faqs: [
      {
        q: 'What resolution should I choose if my phone model isn’t listed?',
        a: 'Most modern Android phones use 1080 × 2400 (20:9 aspect ratio), and modern iPhones use 1179 × 2556 or 1320 × 2868.',
      },
    ],
    guideHref: '/guides/phone-screen-resolutions-explained/',
    guideLabel: 'Read Phone Wallpaper Sizes & Resolutions Explained',
    related: [
      { href: '/tools/resolution-converter/', label: 'Resize for multiple devices at once' },
      { href: '/tools/device-preview/', label: 'Check clock overlap in Device Preview' },
    ],
  },

  'resolution-converter': {
    id: 'resolution-converter',
    path: '/tools/resolution-converter/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Resize One Wallpaper for Multiple Devices',
    intro:
      'Export the same wallpaper cleanly for Android, iPhone, and iPad aspect ratios in seconds without distorting the image.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Upload your high-resolution wallpaper',
        text: 'Select the original full-size image from your computer or phone.',
      },
      {
        title: 'Select the target device resolutions',
        text: 'Pick the phone or tablet presets you want to generate (for example, iPhone Pro Max, Android QHD+, and iPad).',
      },
      {
        title: 'Download each resized file',
        text: 'Export crisp PNG or JPEG files tailored to each screen’s exact pixel width and height.',
      },
    ],
    faqs: [
      {
        q: 'Does converting up to a larger resolution add detail?',
        a: 'Starting with the highest-resolution original gives the sharpest result. Scaling a small screenshot up will look softer than starting from an original photo.',
      },
    ],
    guideHref: '/guides/phone-screen-resolutions-explained/',
    guideLabel: 'Learn about aspect ratios and pixel sizes',
    related: [
      { href: '/tools/wallpaper-cropper/', label: 'Crop manually in Wallpaper Cropper' },
      { href: '/studio/', label: 'Add a zipper in Studio' },
    ],
  },

  'background-effects': {
    id: 'background-effects',
    path: '/tools/background-effects/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Generate Custom Gradient, Glow, and Grain Backgrounds',
    intro:
      'Create clean, distraction-free wallpapers with smooth gradients, radial glows, and subtle film grain that make metallic zippers pop.',
    estimatedTime: 'PT2M',
    steps: [
      {
        title: 'Pick your base palette colours',
        text: 'Choose two or three harmonious colours for your background gradient.',
      },
      {
        title: 'Adjust glow, vignette, and texture grain',
        text: 'Add a subtle spotlight behind where your zipper will sit, or dial in fine grain for a tactile matte finish.',
      },
      {
        title: 'Download or send to Studio',
        text: 'Save the generated background at full phone resolution or bring it straight into ZipperLock Studio to add a metallic zipper and clock.',
      },
    ],
    faqs: [
      {
        q: 'Why do gradient backgrounds work so well with zipper lock screens?',
        a: 'Clean gradients avoid visual clutter behind the zipper teeth, making gold, silver, rose gold, and holographic finishes look sharper and easier to read.',
      },
    ],
    guideHref: '/guides/choosing-photos-for-zipper-wallpapers/',
    guideLabel: 'Read tips on background contrast & composition',
    related: [
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
      { href: '/themes/', label: 'Browse finished themes' },
    ],
  },

  'background-removal': {
    id: 'background-removal',
    path: '/tools/background-removal/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Remove Plain Backgrounds from a Photo in Your Browser',
    intro:
      'Isolate subjects from solid or simple backgrounds locally on your device before layering them onto a custom lock screen.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Upload a photo with a clear subject',
        text: 'Choose a portrait, pet, or object image with good contrast against a plain or evenly lit backdrop.',
      },
      {
        title: 'Adjust the tolerance slider',
        text: 'Tune the threshold until the background disappears cleanly while preserving the edges of your subject.',
      },
      {
        title: 'Download transparent PNG',
        text: 'Save the cutout as a transparent PNG and layer it onto any gradient or wallpaper in the Studio.',
      },
    ],
    faqs: [
      {
        q: 'Is my photo sent to an external AI server?',
        a: 'No. Background removal runs entirely in your browser canvas for complete privacy.',
      },
    ],
    guideHref: '/guides/choosing-photos-for-zipper-wallpapers/',
    guideLabel: 'See photo preparation tips for zipper wallpapers',
    related: [
      { href: '/tools/background-effects/', label: 'Generate a new backdrop' },
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
    ],
  },

  'sound-preview': {
    id: 'sound-preview',
    path: '/tools/sound-preview/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Preview and Compare Zipper Sound Effects',
    intro:
      'Hear the acoustic difference between fine nylon coils, classic stamped brass teeth, and chunky moulded zippers.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Turn up your device volume',
        text: 'Ensure your phone or computer is unmuted so browser Web Audio playback is audible.',
      },
      {
        title: 'Tap or drag across each zipper sound card',
        text: 'Trigger Metal, Coil, and Chunky zipper audio profiles to hear how pitch and tooth cadence respond to drag speed.',
      },
      {
        title: 'Try your favourite sound in the Unlock Simulator',
        text: 'Head to the Simulator to pair your preferred sound effect with live 3D zipper physics and vibration.',
      },
    ],
    faqs: [
      {
        q: 'Are these real audio recordings or synthesised?',
        a: 'ZipperLock synthesises crisp tooth-by-tooth clicks in real time using the Web Audio API so the sound stays in exact sync with how fast you drag.',
      },
    ],
    guideHref: '/guides/zipper-anatomy-teeth-sliders-pullers/',
    guideLabel: 'Learn how zipper materials change sound & feel',
    related: [
      { href: '/simulator/', label: 'Open the Unlock Simulator' },
      { href: '/styles/', label: 'Compare teeth styles' },
    ],
  },

  'preset-generator': {
    id: 'preset-generator',
    path: '/tools/preset-generator/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Generate Instant Zipper Lock Screen Inspiration',
    intro:
      'Stuck on what combination to build? Shuffle curated backgrounds, metallic finishes, teeth shapes, and pullers in one click.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Click Shuffle to roll a fresh design',
        text: 'Each click pairs a background, metal finish, teeth style, puller, and clock layout automatically.',
      },
      {
        title: 'Preview the generated lock screen',
        text: 'Check how the metallic contrast and puller charm look together on the phone frame.',
      },
      {
        title: 'Send any roll to the Studio to customise',
        text: 'When a random combination catches your eye, click Open in Studio to refine it or drop in your own photo.',
      },
    ],
    faqs: [
      {
        q: 'Can I keep shuffling without losing a good idea?',
        a: 'Open any design you like in a new tab or click Save to Projects once you load it into the Studio.',
      },
    ],
    guideHref: '/guides/how-to-use-zipperlock-studio/',
    guideLabel: 'Learn how to refine presets in the Studio',
    related: [
      { href: '/themes/', label: 'Browse curated themes' },
      { href: '/studio/', label: 'Open Zipper Lock Studio' },
    ],
  },

  'device-preview': {
    id: 'device-preview',
    path: '/tools/device-preview/',
    eyebrow: 'Step-by-step tutorial',
    title: 'How to Test Your Wallpaper on Realistic Phone Lock Screens',
    intro:
      'Avoid clock overlaps, notch cut-outs, and hidden zipper pullers by checking your wallpaper inside real Android and iOS lock screen frames before saving it to your phone.',
    estimatedTime: 'PT1M',
    steps: [
      {
        title: 'Upload your finished wallpaper',
        text: 'Select the wallpaper PNG or JPEG you exported from ZipperLock Studio or another editor.',
      },
      {
        title: 'Switch between iPhone and Android lock screen layouts',
        text: 'Toggle device frames to see where the Dynamic Island, camera punch-hole, system clock, and bottom flashlight/camera buttons sit.',
      },
      {
        title: 'Fix any overlaps in the Studio if needed',
        text: 'If the system clock covers your zipper puller or faces, go back to the Studio and lower the Puller Start slider or switch off the baked-in clock.',
      },
    ],
    faqs: [
      {
        q: 'Why does my wallpaper look different on iPhone vs Samsung?',
        a: 'iOS places a large centred clock near the top quarter of the screen, while Samsung One UI lets you reposition or resize the clock widget.',
      },
    ],
    guideHref: '/guides/set-lock-screen-wallpaper-iphone/',
    guideLabel: 'Read our iPhone & Android lock screen setup guides',
    related: [
      { href: '/guides/set-lock-screen-wallpaper-android/', label: 'Android setup guide' },
      { href: '/tools/wallpaper-cropper/', label: 'Reframe in Wallpaper Cropper' },
    ],
  },
};
