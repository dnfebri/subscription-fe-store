export const DUMMY_API = {
  imgUrl: (i: number) => {
    return `https://source.unsplash.com/random/500x300/?nature${
      i && "&sig=" + i
    }`;
  },
};
