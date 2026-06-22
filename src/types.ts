/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Wish {
  id: string;
  name: string;
  message: string;
  status: 'hadir' | 'belum_pasti' | 'tidak_hadir';
  timestamp: string;
}

export interface LoveStoryEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface EventDetail {
  title: string;
  dateStr: string;
  timeStr: string;
  timeZone: string;
  locationName: string;
  address: string;
  mapEmbedUrl: string;
  mapNavUrl: string;
}
