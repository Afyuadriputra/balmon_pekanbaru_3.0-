export type ImageSource =
  | {
      type: "file";
      src: string;
    }
  | {
      type: "url";
      src: string;
    };

export type ImageMedia = {
  source: ImageSource;
  alt: string;
  width?: number;
  height?: number;
};

export type VideoSource =
  | {
      type: "file";
      src: string;
      poster?: ImageMedia;
    }
  | {
      type: "youtube";
      url: string;
      embedUrl: string;
      thumbnail: ImageMedia;
    };

export type VideoMedia = {
  source: VideoSource;
  title: string;
  ariaLabel: string;
};

export type LinkSource =
  | {
      type: "internal";
      href: string;
    }
  | {
      type: "external";
      href: string;
    }
  | {
      type: "file";
      href: string;
      download?: boolean;
    };
