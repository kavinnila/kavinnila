/** Edit any time: set done: true when you tick one off. */
export type BucketItem = {
  title: string;
  note?: string;
  done: boolean;
};

export const bucketListIntro = {
  eyebrow: "Someday, soon",
  title: "Bucket list.",
  lead: "Things I want to see, make and learn. Crossed off slowly.",
};

export const bucketList: BucketItem[] = [
  { title: "Photograph the northern lights", note: "Placeholder", done: false },
  { title: "Publish BookMini", note: "Placeholder", done: false },
  { title: "Solo trip", note: "Placeholder", done: false },
  { title: "Ship an open-source data project", note: "Placeholder", done: true },
  { title: "Experience a snow-ridden winter", note: "Placeholder", done: false },
];
