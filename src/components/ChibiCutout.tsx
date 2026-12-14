import React, { useId } from 'react';
import lineup from '../assets/images/chibi_couples_lineup.jpg';
import blackRed from '../assets/instagram/couple-black-red-florals.jpg';
import sacred from '../assets/instagram/sacred-heart-and-our-lady.jpg';
import { IMAGES } from '../data/chibiData';

const { workspace: desk, familyPortrait: family } = IMAGES;

// Each doll traced by hand on the 2000x1116 line-up photo: head ellipse, body path, bounding box [x1,y1,x2,y2].
const DOLLS = {
  suit: { box: [112, 256, 320, 852], head: [206, 354, 96, 95], body: 'M150 430Q205 412 270 430Q308 445 311 475L318 830Q315 848 220 850Q135 848 129 830L117 470Q121 440 150 430Z' },
  floral: { box: [322, 280, 526, 832], head: [410, 363, 82, 81], body: 'M358 435L462 435C480 455 500 520 510 580C520 660 524 740 521 800Q515 830 425 831Q340 829 330 808C322 720 320 650 325 590C335 520 350 460 358 435Z' },
  mint: { box: [570, 268, 750, 821], head: [658, 347, 87, 79], body: 'M610 418Q660 408 715 420Q745 435 747 462L749 803Q735 818 660 819Q582 817 580 802L574 465Q579 432 610 418Z' },
  teal: { box: [756, 284, 954, 819], head: [853, 366, 82, 81], body: 'M805 430L902 430C920 460 938 520 945 600C952 680 951 740 939 800Q920 817 855 818Q776 814 768 795C756 720 758 640 769 570C779 500 792 455 805 430Z' },
  maroon: { box: [982, 260, 1172, 840], head: [1079, 353, 93, 93], body: 'M1020 433Q1080 420 1140 433Q1169 450 1169 478L1168 822Q1150 838 1075 839Q996 837 986 820L985 470Q991 445 1020 433Z' },
  gold: { box: [1176, 278, 1380, 844], head: [1279, 364, 90, 85], body: 'M1222 435L1335 435C1355 465 1372 520 1377 600C1383 680 1374 760 1361 825Q1345 842 1275 843Q1196 839 1189 820C1177 740 1177 660 1183 590C1193 520 1208 465 1222 435Z' },
  saree: { box: [1449, 283, 1658, 855], head: [1567, 365, 90, 82], body: 'M1508 440L1625 440C1645 470 1654 540 1656 620C1658 720 1651 790 1640 838Q1620 854 1560 854Q1471 849 1461 830C1450 740 1450 640 1463 575C1476 510 1492 465 1508 440Z' },
  cream: { box: [1666, 254, 1890, 875], head: [1785, 350, 104, 95], body: 'M1720 430Q1785 420 1850 432Q1884 448 1887 480L1874 855Q1850 874 1770 874Q1676 869 1667 848L1675 470Q1686 442 1720 430Z' },
  // other photos (1376x768). The family photo was shot at an angle: `stand` turns those dolls upright.
  keepsake: { photo: desk, box: [572, 160, 902, 704], head: [671, 228, 67, 66], body: 'M610 292Q640 278 672 286Q720 278 738 296L738 568Q672 592 611 568ZM747 257A65 64 0 1 1 877 257A65 64 0 1 1 747 257ZM770 312Q810 300 850 312C862 350 875 400 872 450C872 500 866 545 858 568Q810 588 757 568C742 520 737 450 745 400C750 365 762 335 770 312ZM572 590C572 555 650 530 737 528C830 528 901 555 901 590L899 640C890 680 820 703 737 703C650 703 575 680 573 640Z' },
  redDress: { photo: family, box: [-75, -388, 75, 8], stand: { foot: [558, 613], at: 0 }, head: [662, 307, 62, 60], body: 'M612 348Q640 345 690 368C680 400 680 450 670 480L618 610Q605 630 570 625L508 603Q496 592 501 575C510 520 535 440 565 390Q585 360 612 348Z' },
  printDress: { photo: family, box: [73, -365, 223, 8], stand: { foot: [690, 655], at: 148 }, head: [785, 372, 62, 60], body: 'M738 418Q765 425 805 440L800 465C803 520 782 600 752 668Q740 682 715 676L642 650Q626 642 630 625C645 560 690 460 715 432Z' },
  child: { photo: family, box: [218, -280, 362, 8], stand: { foot: [822, 710], at: 290 }, head: [888, 512, 67, 66], body: 'M836 558Q870 548 930 568Q915 640 888 722Q860 736 820 722Q775 705 757 680Q765 640 800 590Q815 565 836 558Z' },
  // portrait photos: `size` is the photo's pixel size
  redLady: { photo: blackRed, size: [1566, 2000], box: [-225, -1170, 225, 12], stand: { foot: [622, 1750], at: 0, lean: -2 }, head: [584, 765, 170, 167], body: 'M505 900L675 900C715 990 770 1130 805 1280Q825 1420 818 1550L805 1692Q720 1745 620 1752Q510 1748 440 1722C420 1620 402 1500 402 1400C405 1280 420 1180 440 1080Q465 970 505 900Z' },
  redGent: { photo: blackRed, size: [1566, 2000], box: [205, -1275, 600, 12], stand: { foot: [1062, 1705], at: 400, lean: -6.5 }, head: [932, 610, 182, 177], body: 'M825 765L1040 750Q1125 800 1150 870C1180 1050 1215 1350 1245 1630Q1180 1700 1060 1708Q930 1712 878 1665C860 1450 830 1250 800 1100Q780 920 790 865Z' },
  heart: { photo: sacred, size: [1500, 2000], box: [108, 93, 765, 1845], head: [433, 405, 325, 310], body: 'M315 690L590 690C650 850 700 1020 720 1200Q755 1420 760 1650Q745 1750 650 1790Q450 1845 250 1790Q170 1750 158 1650C160 1450 175 1200 200 1050Q240 850 315 690Z' },
  lady: { photo: sacred, size: [1500, 2000], box: [815, 103, 1437, 1858], head: [1132, 408, 303, 305], body: 'M975 660L1290 660C1330 820 1370 1050 1385 1300Q1400 1500 1398 1660Q1390 1760 1310 1800Q1150 1870 960 1820Q850 1780 818 1700C812 1500 815 1300 835 1150Q880 880 975 660Z' },
};

export type DollId = keyof typeof DOLLS;

/** width / height of a group of dolls, all from the same photo */
export const bounds = (dolls: DollId[]) => {
  const boxes = dolls.map((d) => DOLLS[d].box);
  const x = Math.min(...boxes.map((b) => b[0]));
  const y = Math.min(...boxes.map((b) => b[1]));
  return { x, y, w: Math.max(...boxes.map((b) => b[2])) - x, h: Math.max(...boxes.map((b) => b[3])) - y };
};

const DEPTH = 6;
const LEAN = 18.6; // degrees the family photo dolls lean to the right

/** Traced dolls with stacked darker copies behind them, so they have thickness when turned. */
export const ChibiCutout: React.FC<{ dolls: DollId[]; label: string }> = ({ dolls, label }) => {
  const id = useId();
  const picked = dolls.map((d) => DOLLS[d]);
  const { x, y, w, h } = bounds(dolls);
  const first = picked[0];
  const [pw, ph] = 'size' in first ? first.size : [1376, 768];
  const photo = 'photo' in first ? { href: first.photo, width: pw, height: ph } : { href: lineup, width: 2000, height: 1116 };
  return (
    <div className="chibi-3d" role="img" aria-label={label} style={{ aspectRatio: `${w} / ${h}` }}>
      {Array.from({ length: DEPTH }, (_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox={`${x} ${y} ${w} ${h}`}
          style={{
            transform: `translateZ(${(i - DEPTH + 1) * 3}px)`,
            filter: i < DEPTH - 1 ? 'brightness(0.55)' : undefined,
          }}
        >
          {picked.map((d, j) => {
            const stand = 'stand' in d ? d.stand : null;
            return (
              <g
                key={d.body}
                transform={stand ? `translate(${stand.at} 0) rotate(${-((stand as { lean?: number }).lean ?? LEAN)}) translate(${-stand.foot[0]} ${-stand.foot[1]})` : undefined}
              >
                <clipPath id={`${id}${i}-${j}`}>
                  <ellipse cx={d.head[0]} cy={d.head[1]} rx={d.head[2]} ry={d.head[3]} />
                  <path d={d.body} />
                </clipPath>
                <image {...photo} clipPath={`url(#${id}${i}-${j})`} />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
};
