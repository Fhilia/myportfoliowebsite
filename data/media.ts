// Drop your real images in /public/images and paste the paths here. Empty string = labelled placeholder.
export const OUTSIDE_PHOTOS = { running: '', hiking: '', coding: '' };

// Adiparagata app screens (phone frame cycles through these).
export const ADIPARAGATA_SCREENS: string[] = ['', '', ''];

// Optional image beside each "What I did" step, by project id (index = step).
export const PROJECT_STEP_IMAGES: Record<string, string[]> = {};

// Design projects shown as a gallery. captions are optional (placeholder shown when empty).
export const PROJECT_GALLERY: Record<string, { src: string; caption?: string; caption_cn?: string }[]> = {
  'des-linkain': [
    { src: '/images/linkain_feed_1.png' }, { src: '' }, { src: '' }, { src: '' }, { src: '' }, { src: '' },
  ],
  'des-gc-volunteer': [{ src: '' }, { src: '' }, { src: '' }, { src: '' }, { src: '' }, { src: '' }],
};

// "A little bit about me…" story. Put your files in public/images/story/ and paste the paths here, e.g.
// running: '/images/story/running.jpg', hiking: '/images/story/hiking.jpg', building: '/images/story/building-screenshot.png'
// Empty src = labelled placeholder.
// On desktop every story photo uses one fixed frame shape at every window size (the whole stage just scales),
// cropped with object-fit: cover around a focal point. On phones the frame takes the photo's own shape (whole photo).
// ratio    = frame width / height on desktop. Leave it out for the default (STORY.photoRatio in components/AboutStory.tsx, 8 / 5).
//            Examples: 3 / 2, 16 / 9, 4 / 3. A lower number is a taller frame (shows more of the photo's height).
//            The building chapter's tablet frame does not use ratio or position: its screen always takes the screenshot's own
//            shape (read from the file on load), so the whole screenshot shows with no cropping. It is 4 / 3 while src is empty.
// position = focal point of the crop, CSS object-position 'x% y%' (0% 0% = top-left, 50% 50% = centre, 50% 100% = bottom).
//            Raise y to show more of the bottom of the photo, lower it to show more of the top.
export interface StoryImage { src: string; ratio?: number; position?: string }
export const STORY_MEDIA: Record<'running' | 'hiking' | 'building', StoryImage> = {
  running: { src: '/images/story/running.jpg', ratio: 4 / 3, position: '50% 75%' }, // a hair taller than 8 / 5 so cap and shoes both fit
  hiking: { src: '/images/story/hiking.jpg' },
  building: { src: '/images/story/building-screenshot.png' },
};

// Garmin Running App Dashboard: screenshot shown inside the laptop frame (featured section).
// Drop your file in public/images/running-dashboard/ (e.g. dashboard.png) and paste the path, e.g. '/images/running-dashboard/dashboard.png'.
// Empty string = labelled placeholder. Use the dashboard's demo mode (add ?demo to the page address) for the screenshot.
export const RUNNING_DASHBOARD_SCREENSHOT = '/images/running-dashboard/dashboard.png';
// Its project page has one image slot per "What I did" step: add them to PROJECT_STEP_IMAGES above under the id 'eng-running-dashboard'
// (e.g. 'eng-running-dashboard': ['/images/running-dashboard/step-1.png', ...]; index = step).
