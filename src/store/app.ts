import { defineStore } from 'pinia';
import bonkImg from '@/assets/allies/bonk.jpg';
import joeImg from '@/assets/allies/joe.jpg';
import nylaImg from '@/assets/allies/nyla.jpg';
import wangchaiImg from '@/assets/allies/wangchai.jpg';

export interface SocialLinks {
  x: string;
  telegram: string;
}

export interface AllyItem {
  name: string;
  tagline: string;
  url: string;
  image: string;
}

export interface MemberItem {
  name: string;
  src: string;
  link: string;
  des: string;
}

export interface MemeItem {
  id: string;
  title: string;
  src: string;
  ratio: '1:1' | '4:3';
}

export const useAppStore = defineStore('app', {
  state: () => ({
    siteName: '蜜蜂狗',
    slogan: 'A little dog born with a meme',
    token: '1543|QvPjXxaNbquH4mv7CHioSPVJdgoErxANlQI610sZ',
    socialLinks: {
      x: 'https://x.com/beedog_bsc',
      telegram: 'https://t.me/mifenggoutg',
    } as SocialLinks,
    allies: [
      { name: 'BONK', tagline: 'The community token of web3', url: '#', image: bonkImg },
      { name: 'Joe', tagline: 'Just an average Joe', url: '#', image: joeImg },
      { name: 'Nyla', tagline: 'The Interactive AI Agent', url: '#', image: nylaImg },
      { name: 'WangChai', tagline: 'BonkFun最大的中文社区', url: '#', image: wangchaiImg },
    ] as AllyItem[],
    memes: [] as MemeItem[],
    members: [
      {
        name: 'JiaoXing',
        src: 'https://pbs.twimg.com/profile_images/1863072463170760704/5Cl3x7Dg_400x400.jpg',
        link: 'https://x.com/huigendeshen',
        des: '创始人',
      },
      {
        name: 'Jason',
        src: 'https://pbs.twimg.com/profile_images/1956424462985003008/IEU2VlYk_400x400.jpg',
        link: 'https://x.com/Jason6237727695',
        des: '创意部门主管',
      },
      {
        name: 'AlexWong',
        src: 'https://pbs.twimg.com/profile_images/1857295311632527360/43vQPtpH_400x400.jpg',
        link: 'https://x.com/sadd_asd77675',
        des: '推广部门强力冲推手',
      },
      {
        name: 'Jay',
        src: 'https://pbs.twimg.com/profile_images/1954127676148752384/Aq7TB_qs_400x400.jpg',
        link: 'https://x.com/Jaywillberichaf',
        des: '官方推特运营',
      },
      {
        name: '云平',
        src: 'https://pbs.twimg.com/profile_images/1954172086588702720/qmf5wfat_400x400.jpg',
        link: 'https://x.com/MYP_1107',
        des: '推广部门强力冲推手',
      },
      {
        name: 'YEZ',
        src: 'https://pbs.twimg.com/profile_images/1954121453307334656/0oO9XryA_400x400.jpg',
        link: 'https://x.com/JimmyJiang967',
        des: '创意部门主管及梗图专家',
      },
      {
        name: '变数',
        src: 'https://pbs.twimg.com/profile_images/1959851988025548800/lBDN6BRq_400x400.jpg',
        link: 'https://x.com/BitBian',
        des: '推广部门强力冲推手',
      },
      {
        name: '🔶Rh',
        src: 'https://pbs.twimg.com/profile_images/1954171093000089600/eKfZNbma_400x400.jpg',
        link: 'https://x.com/2302362766V',
        des: '内容部门主管',
      },
      {
        name: 'JJZEN',
        src: 'https://pbs.twimg.com/profile_images/1960870636391424001/I6hRIiEZ_400x400.jpg',
        link: 'https://x.com/JJZEN888',
        des: '推广部门主管',
      },
      {
        name: '无糖冰美式',
        src: 'https://pbs.twimg.com/profile_images/1959865867745075200/NXjTUxio_400x400.jpg',
        link: 'https://x.com/IcedNoCap',
        des: '推广部门主管',
      },
      {
        name: 'Yu',
        src: 'https://pbs.twimg.com/profile_images/1954102835081269248/Yeq09twm_400x400.jpg',
        link: 'https://x.com/ziyugood',
        des: '推广部门主管',
      },
      {
        name: '小新',
        src: 'https://pbs.twimg.com/profile_images/1954148239592378368/6b5VTyyq_400x400.jpg',
        link: 'https://x.com/dng1311911',
        des: '推广部门主管',
      },
    ] as MemberItem[],
    stickers: [
      {
        id: 'bee-01',
        name: '蜜蜂狗',
        tags: ['beedog', 'face','人物'],
        thumb: new URL('@/assets/stickers/beedog.png', import.meta.url).href,
        url: new URL('@/assets/stickers/beedog.png', import.meta.url).href,
      },
      {
        id: 'bee-02',
        name: '蜜蜂狗2',
        tags: ['beedog', 'face','人物'],
        thumb: new URL('@/assets/stickers/beedog2.png', import.meta.url).href,
        url: new URL('@/assets/stickers/beedog2.png', import.meta.url).href,
      },
      {
        id: 'bee-03',
        name: '蜜蜂狗3',
        tags: ['beedog', 'face'],
        thumb: new URL('@/assets/stickers/beedog3.png', import.meta.url).href,
        url: new URL('@/assets/stickers/beedog3.png', import.meta.url).href,
      },
      {
        id: 'mj-01',
        name: '墨镜1',
        tags: ['装饰', '墨镜'],
        thumb: new URL('@/assets/stickers/mj1.png', import.meta.url).href,
        url: new URL('@/assets/stickers/mj1.png', import.meta.url).href,
      },
      {
        id: 'mj-02',
        name: '墨镜2',
        tags: ['装饰', '墨镜'],
        thumb: new URL('@/assets/stickers/mj2.png', import.meta.url).href,
        url: new URL('@/assets/stickers/mj2.png', import.meta.url).href,
      },
      {
        id: 'mj-03',
        name: '墨镜3',
        tags: ['装饰', '墨镜'],
        thumb: new URL('@/assets/stickers/mj3.png', import.meta.url).href,
        url: new URL('@/assets/stickers/mj3.png', import.meta.url).href,
      },
      {
        id: 'bee-1',
        name: '蜜蜂',
        tags: ['装饰'],
        thumb: new URL('@/assets/stickers/bee.png', import.meta.url).href,
        url: new URL('@/assets/stickers/bee.png', import.meta.url).href,
      },
      {
        id: 'bnb-1',
        name: 'BNB',
        tags: ['装饰'],
        thumb: new URL('@/assets/stickers/bnb.png', import.meta.url).href,
        url: new URL('@/assets/stickers/bnb.png', import.meta.url).href,
      },
      // {
      //   id: 'kadense-1',
      //   name: 'Kadense',
      //   tags: ['Kadense', '人物'],
      //   thumb: new URL('@/assets/stickers/Kadense1.png', import.meta.url).href,
      //   url: new URL('@/assets/stickers/Kadense1.png', import.meta.url).href,
      // },
      // {
      //   id: 'nom-1',
      //   name: 'Nom',
      //   tags: ['Nom', '人物'],
      //   thumb: new URL('@/assets/stickers/nom1.png', import.meta.url).href,
      //   url: new URL('@/assets/stickers/nom1.png', import.meta.url).href,
      // },
      // {
      //   id: 'nom-2',
      //   name: 'Nom2',
      //   tags: ['Nom', '人物'],
      //   thumb: new URL('@/assets/stickers/nom2.png', import.meta.url).href,
      //   url: new URL('@/assets/stickers/nom2.png', import.meta.url).href,
      // },
      // {
      //   id: 'tom-1',
      //   name: 'Tom',
      //   tags: ['Tom', '人物'],
      //   thumb: new URL('@/assets/stickers/tom.png', import.meta.url).href,
      //   url: new URL('@/assets/stickers/tom.png', import.meta.url).href,
      // },
      // {
      //   id: 'bonk-1',
      //   name: 'BONK',
      //   tags: ['BONK', '人物'],
      //   thumb: new URL('@/assets/stickers/bonk.png', import.meta.url).href,
      //   url: new URL('@/assets/stickers/bonk.png', import.meta.url).href,
      // },
    ],
  }),
  getters: {
    siteTitle: (state) => `${state.siteName} — ${state.slogan}`,
  },
  actions: {
    loadMemesFromAssets() {
      // Load all images under src/assets/meme-samples as URLs
      const modules = import.meta.glob('@/assets/meme-samples/*.{jpg,jpeg,png,webp,svg}', {
        as: 'url',
        eager: true,
      }) as Record<string, string>;

      const entries = Object.entries(modules);

      // Build MemeItem list from filenames
      this.memes = entries.map(([fullPath, url], index) => {
        const file = fullPath.split('/').pop() || `meme-${index + 1}`;
        const base = file.replace(/\.[^.]+$/, '');
        // naive ratio guess by common sizes in filename (optional)
        const ratio: MemeItem['ratio'] = /1x1|square/i.test(base) ? '1:1' : '4:3';
        return {
          id: `m${index + 1}`,
          title: base,
          src: url,
          ratio,
        } as MemeItem;
      });
    },
  },
});
