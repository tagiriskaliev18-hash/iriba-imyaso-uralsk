import { describe, expect, it } from 'vitest';
import {
  buildWhatsAppDishOrderUrl,
  DISHES,
  formatTenge,
  SHOP_INFO,
  STORE_HIGHLIGHTS,
} from '../src/data/products';
import { getCookTargets, getPlatedTargets } from '../src/scene/CookingDirector';

function minPairDistXZ(pts: Array<{ x: number; z: number }>) {
  let minD = Infinity;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].z - pts[j].z);
      if (d < minD) minD = d;
    }
  }
  return minD;
}

describe('I Riba I Myaso Uralsk 3D market catalog & layout', () => {
  it('contains all 8 real Uralsk seafood products & real shop highlights', () => {
    expect(DISHES).toHaveLength(8);
    expect(STORE_HIGHLIGHTS).toHaveLength(3);
    for (const d of DISHES) {
      expect(d.price).toBeGreaterThan(0);
      expect(d.recipe.steps).toHaveLength(4);
      expect(d.recipe.ingredients.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('contains verified Uralsk Privokzalnaya address, phone, and sister Astana link', () => {
    expect(SHOP_INFO.address).toContain('Курмангазы, 208');
    expect(SHOP_INFO.phones.orders.raw).toBe('77017578268');
    expect(SHOP_INFO.sisterShop.handle).toBe('@more_produktovastana');
    expect(formatTenge(9700)).toBe('9 700 ₸');
    expect(buildWhatsAppDishOrderUrl(DISHES[0])).toContain('https://wa.me/77017578268');
  });

  it('keeps multi-piece layouts collision-free (including 0.46x scaled moyva)', () => {
    for (const dish of DISHES) {
      const cook = getCookTargets(dish);
      const plated = getPlatedTargets(dish);
      expect(cook).toHaveLength(dish.pieceCount);
      expect(plated).toHaveLength(dish.pieceCount);
      if (dish.pieceCount >= 2 && dish.pieceCount <= 7 && (dish.pieceScale ?? 1) >= 0.65) {
        expect(minPairDistXZ(plated)).toBeGreaterThan(0.45);
      }
      if (dish.id === 'moyva') {
        expect(minPairDistXZ(plated)).toBeGreaterThan(0.28);
      }
    }
  });
});
