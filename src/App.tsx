import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  ChefHat,
  Clock,
  ExternalLink,
  Fish,
  Flame,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Sparkles,
  Truck,
  Users,
} from 'lucide-react';
import {
  buildWhatsAppInquiryUrl,
  COMBO_SETS,
  DISHES,
  formatTenge,
  SHOP_INFO,
  type DishProduct,
  type ProductCategory,
  type StageKey,
} from './data/products';
import { preloadAinusha3DAssets } from './scene/AinushaStage';
import { AinushaLogo } from './ui/AinushaLogo';
import { CookingTheater } from './ui/CookingTheater';
import { UralskShopMap } from './ui/UralskShopMap';

declare global {
  interface Window {
    __ready?: boolean;
  }
}

export const App: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ProductCategory>('all');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(DISHES[0].id);
  const [active3dDish, setActive3dDish] = useState<DishProduct | null>(null);
  const [initial3dStage, setInitial3dStage] = useState<StageKey | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    window.__ready = true;
    const prefetchTimer = window.setTimeout(preloadAinusha3DAssets, 700);
    const params = new URLSearchParams(window.location.search);
    if (params.get('reduced') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedMotion(true);
    }
    const qDish = params.get('3d');
    const qStage = params.get('stage') as StageKey | null;
    if (qDish) {
      const found = DISHES.find((d) => d.id === qDish);
      if (found) {
        setActive3dDish(found);
        setSelectedRecipeId(found.id);
        setInitial3dStage(qStage);
      }
    }
    return () => window.clearTimeout(prefetchTimer);
  }, []);

  const visibleDishes = useMemo(
    () => (filter === 'all' ? DISHES : DISHES.filter((d) => d.category === filter)),
    [filter],
  );

  const selectedRecipeDish = useMemo(
    () => DISHES.find((d) => d.id === selectedRecipeId) ?? DISHES[0],
    [selectedRecipeId],
  );

  const openDishIn3D = (dish: DishProduct, stage: StageKey | null = null) => {
    setInitial3dStage(stage);
    setActive3dDish(dish);
    setSelectedRecipeId(dish.id);
  };

  const openRecipeSection = (dish: DishProduct) => {
    setSelectedRecipeId(dish.id);
    document.getElementById('recipes')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const base = import.meta.env.BASE_URL || './';
  const assetUrl = (p: string) => (p.startsWith('/') ? `${base}${p.slice(1)}` : p);

  return (
    <div className="site-page">
      <a className="skip-link" href="#menu">
        Перейти к витрине
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#top" className="header-brand" aria-label="И Рыба И Мясо — главная">
            <AinushaLogo compact />
          </a>

          <nav className="header-nav" aria-label="Навигация">
            <a href="#menu">Каталог</a>
            <a href="#recipes">Рецепты</a>
            <a href="#sets">Сеты</a>
            <a href="#about">О магазине</a>
            <a href="#visit">На карте</a>
          </nav>

          <a href={`tel:+${SHOP_INFO.phones.orders.raw}`} className="btn-call">
            <Phone size={15} strokeWidth={2.2} />
            <span>{SHOP_INFO.phones.orders.display}</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="halal-chip">
                <Fish size={15} strokeWidth={2.1} />
                <span>
                  {SHOP_INFO.halalBadge} · {SHOP_INFO.city}
                </span>
              </div>

              <h1 className="hero-title">
                Свежая рыба, икра и полуфабрикаты <span className="brand-red">без предоплаты</span>
              </h1>

              <p className="hero-lead">
                Более 45 видов рыбы и деликатесов у ЖД Вокзала Уральска (ул. Курмангазы, 208): стрипсы сёмги, икра
                горбуши, котлеты из 100% филе горбуши, гёдза и фиш-кейки. Нажмите «Готовить в 3D» — увидите каждый
                шаг от пачки до подачи на стол!
              </p>

              <div className="hero-actions">
                <button type="button" className="btn-primary btn-hero-cook" onClick={() => scrollToSection('menu')}>
                  <Flame size={18} />
                  <span>Готовить в 3D</span>
                </button>
                <button type="button" className="btn-secondary" onClick={() => scrollToSection('recipes')}>
                  <BookOpen size={17} />
                  <span>Рецепты</span>
                </button>
                <button type="button" className="btn-secondary" onClick={() => scrollToSection('visit')}>
                  <MapPin size={17} />
                  <span>На карте</span>
                </button>
              </div>

              <dl className="hero-proof">
                <div>
                  <dt>{SHOP_INFO.followers}</dt>
                  <dd>постоянных покупателей в @iribaimyasouralsk</dd>
                </div>
                <div>
                  <dt>10:00–17:00</dt>
                  <dd>без выходных у ЖД Вокзала</dd>
                </div>
                <div>
                  <dt>Скидки от 2 кг</dt>
                  <dd>и заказ без предоплаты</dd>
                </div>
              </dl>
            </div>

            <div className="hero-visual">
              <img
                src={assetUrl('/images/hero.jpg')}
                alt="Стрипсы сёмги, икра горбуши, котлеты, гёдза и фиш-кейки И Рыба И Мясо Уральск"
                width={1024}
                height={768}
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section id="menu" className="catalog-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2>Витрина «И Рыба И Мясо» · Уральск</h2>
                <p className="section-lead">
                  Нажмите большую кнопку «Готовить в 3D» — откройте упаковку и посмотрите пошаговое приготовление до
                  аппетитной подачи.
                </p>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Категории продукции">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'all'}
                  className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  Все ({DISHES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'fish_caviar'}
                  className={`filter-tab ${filter === 'fish_caviar' ? 'is-active' : ''}`}
                  onClick={() => setFilter('fish_caviar')}
                >
                  Рыба, филе и икра (5)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'fish_craft'}
                  className={`filter-tab ${filter === 'fish_craft' ? 'is-active' : ''}`}
                  onClick={() => setFilter('fish_craft')}
                >
                  Полуфабрикаты (3)
                </button>
              </div>
            </div>

            <div className="catalog-grid">
              {visibleDishes.map((dish) => (
                <article
                  key={dish.id}
                  className="dish-card"
                  onClick={() => openDishIn3D(dish)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openDishIn3D(dish);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${dish.name}, ${formatTenge(dish.price)} — готовить в 3D`}
                >
                  <div className="dish-photo-frame">
                    <img
                      src={assetUrl(dish.image)}
                      alt={`${dish.name} — И Рыба И Мясо Уральск`}
                      loading="lazy"
                      width={1024}
                      height={768}
                    />
                    <span className="dish-time-chip">
                      <Clock size={12} />
                      <span>{dish.cookTime}</span>
                    </span>
                  </div>

                  <div className="dish-card-body">
                    <div className="dish-card-top">
                      <h3>{dish.name}</h3>
                      <strong className="dish-price">{formatTenge(dish.price)}</strong>
                    </div>
                    <p className="dish-specs">
                      {dish.weight} · {dish.piecesNote} · {dish.cookMethodLabel}
                    </p>
                    <p className="dish-desc">{dish.tagline}</p>

                    <div className="dish-card-actions">
                      <button
                        type="button"
                        className="btn-cook-big"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDishIn3D(dish);
                        }}
                      >
                        <Play size={17} fill="currentColor" />
                        <span>Готовить в 3D</span>
                      </button>

                      <button
                        type="button"
                        className="btn-recipe-card"
                        onClick={(e) => {
                          e.stopPropagation();
                          openRecipeSection(dish);
                        }}
                        title={`Открыть рецепт: ${dish.name}`}
                      >
                        <BookOpen size={16} />
                        <span>Рецепт</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="recipes" className="recipes-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2>Рецепты от «И Рыба И Мясо»</h2>
                <p className="section-lead">
                  Простые и быстрые рецепты на каждый день — с точными температурами для сковороды, духовки и аэрогриля.
                </p>
              </div>
              <div className="recipe-head-badge">
                <ChefHat size={17} />
                <span>8 пошаговых рецептов с 3D-показом</span>
              </div>
            </div>

            <div className="recipe-selector" role="tablist" aria-label="Выберите блюдо для рецепта">
              {DISHES.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  role="tab"
                  aria-selected={dish.id === selectedRecipeId}
                  className={`recipe-tab ${dish.id === selectedRecipeId ? 'is-active' : ''}`}
                  onClick={() => setSelectedRecipeId(dish.id)}
                >
                  {dish.shortName}
                </button>
              ))}
            </div>

            <div className="recipe-showcase">
              <div className="recipe-media-col">
                <div className="recipe-photo-box">
                  <img
                    src={assetUrl(selectedRecipeDish.image)}
                    alt={`Рецепт: ${selectedRecipeDish.name}`}
                    width={1024}
                    height={768}
                  />
                  <div className="recipe-photo-pills">
                    <span>
                      <Clock size={14} /> {selectedRecipeDish.cookTime}
                    </span>
                    <span>
                      <Flame size={14} /> {selectedRecipeDish.cookTemp}
                    </span>
                    <span>
                      <Users size={14} /> {selectedRecipeDish.recipe.servings}
                    </span>
                  </div>
                </div>

                <div className="recipe-ingredients-card">
                  <h3>Что понадобится</h3>
                  <ul>
                    {selectedRecipeDish.recipe.ingredients.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="recipe-chef-tip">
                    <strong>Совет магазина:</strong> {selectedRecipeDish.recipe.chefTip}
                  </div>
                </div>
              </div>

              <div className="recipe-steps-col">
                <div className="recipe-title-bar">
                  <div>
                    <span className="recipe-kz-sub">{selectedRecipeDish.kzName}</span>
                    <h3>{selectedRecipeDish.name}</h3>
                  </div>
                  <strong className="recipe-price-tag">{formatTenge(selectedRecipeDish.price)}</strong>
                </div>

                <ol className="recipe-steps-list">
                  {selectedRecipeDish.recipe.steps.map((step) => (
                    <li key={step.stepNumber} className="recipe-step-item">
                      <div className="recipe-step-num">{step.stepNumber}</div>
                      <div className="recipe-step-body">
                        <div className="recipe-step-head">
                          <h4>{step.title}</h4>
                          <span className="recipe-step-temp">{step.tempBadge}</span>
                        </div>
                        <p>{step.instruction}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="recipe-cta-bar">
                  <button
                    type="button"
                    className="btn-cook-xl"
                    onClick={() => openDishIn3D(selectedRecipeDish)}
                  >
                    <Play size={20} fill="currentColor" />
                    <span>Готовить «{selectedRecipeDish.shortName}» в 3D по рецепту</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sets" className="sets-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2>Выгодные наборы к столу</h2>
                <p className="section-lead">
                  Популярные подборки из {SHOP_INFO.handle} — бронируйте в Direct или WhatsApp без предоплаты.
                </p>
              </div>
              <div className="loyalty-banner">
                <Sparkles size={17} />
                <span>{SHOP_INFO.loyaltyNote}</span>
              </div>
            </div>

            <div className="sets-grid">
              {COMBO_SETS.map((set) => (
                <article key={set.id} className="set-card">
                  <div className="set-photo-frame">
                    <img
                      src={assetUrl(set.image)}
                      alt={`${set.name} — И Рыба И Мясо Уральск`}
                      loading="lazy"
                      width={1024}
                      height={768}
                    />
                    <span className="set-tag">{set.tag}</span>
                  </div>
                  <div className="set-card-body">
                    <div className="set-top">
                      <h3>{set.name}</h3>
                      <strong className="set-price">{formatTenge(set.price)}</strong>
                    </div>
                    <p>{set.itemsSummary}</p>
                    <a
                      href={`${SHOP_INFO.links.whatsapp}?text=${encodeURIComponent(`Здравствуйте! Хочу забронировать без предоплаты набор «${set.name}» (${formatTenge(set.price)}).`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="set-link"
                    >
                      <span>Бронь в WhatsApp без предоплаты</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="wrap about-grid">
            <div className="about-story">
              <h2>О магазине «И Рыба И Мясо» в Уральске</h2>
              <p className="about-lead">
                Более <strong>9 600 постоянных клиентов</strong> доверяют нашей витрине у ЖД Вокзала! Дважды в
                неделю получаем свежайшую форель, икру горбуши, стрипсы сёмги и чистые рыбные полуфабрикаты без
                лишнего льда — котлеты из 100% горбуши, гёдза с морепродуктами и сырные фиш-кейки.
              </p>

              <ul className="about-pillars">
                <li>
                  <Award size={18} />
                  <span>
                    <strong>{SHOP_INFO.halalBadge}</strong> — бронируйте в Instagram или WhatsApp и оплачивайте только
                    при получении.
                  </span>
                </li>
                <li>
                  <Truck size={18} />
                  <span>
                    <strong>{SHOP_INFO.paymentNote}</strong> — специальные оптовые цены для семей, кафе и фуршетов.
                  </span>
                </li>
              </ul>
            </div>

            <div className="about-directions">
              <div className="direction-box">
                <h3>Телефон и WhatsApp заказов</h3>
                <p>Работаем каждый день без выходных с 10:00 до 17:00 — рядом с Привокзальной площадью.</p>
                <a href={`tel:+${SHOP_INFO.phones.orders.raw}`} className="direction-phone">
                  <Phone size={15} />
                  <span>{SHOP_INFO.phones.orders.display}</span>
                </a>
              </div>

              <div className="direction-box">
                <h3>Наш магазин в Астане</h3>
                <p>
                  Семейная сеть <strong>{SHOP_INFO.sisterShop.name}</strong> ({SHOP_INFO.sisterShop.handle}) — свежая
                  форель, икра кеты и морские деликатесы в ЖК Asylym Prime.
                </p>
                <a
                  href={SHOP_INFO.sisterShop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="direction-phone"
                >
                  <ExternalLink size={15} />
                  <span>Открыть сайт Астаны</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="visit" className="visit-section">
          <div className="wrap">
            <div className="visit-grid">
              <div className="visit-card">
                <h2>Приходите к нам у ЖД Вокзала</h2>
                <p className="visit-sub">
                  Уральск, ул. Курмангазы, 208 · вход со стороны ул. Привокзальная.
                </p>

                <dl className="contact-list">
                  <div className="contact-item">
                    <dt>
                      <MapPin size={17} />
                      <span>Адрес магазина</span>
                    </dt>
                    <dd>{SHOP_INFO.address}</dd>
                  </div>

                  <div className="contact-item">
                    <dt>
                      <Phone size={17} />
                      <span>Телефон и WhatsApp</span>
                    </dt>
                    <dd>
                      <a href={`tel:+${SHOP_INFO.phones.orders.raw}`} className="contact-phone-link">
                        {SHOP_INFO.phones.orders.display}
                      </a>
                    </dd>
                  </div>

                  <div className="contact-item">
                    <dt>
                      <Clock size={17} />
                      <span>Режим работы</span>
                    </dt>
                    <dd>{SHOP_INFO.hours}</dd>
                  </div>

                  <div className="contact-item">
                    <dt>
                      <Instagram size={17} />
                      <span>Официальный Instagram</span>
                    </dt>
                    <dd>
                      <a href={SHOP_INFO.links.instagram} target="_blank" rel="noreferrer" className="contact-ig-link">
                        {SHOP_INFO.handle} ({SHOP_INFO.followers} подписчиков)
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="visit-buttons">
                  <a href={SHOP_INFO.links.twoGis} target="_blank" rel="noreferrer" className="btn-primary">
                    <MapPin size={16} />
                    <span>Открыть в 2ГИС</span>
                  </a>
                  <a href={SHOP_INFO.links.yandexMaps} target="_blank" rel="noreferrer" className="btn-secondary">
                    <span>Яндекс Карты</span>
                    <ExternalLink size={15} />
                  </a>
                  <a href={buildWhatsAppInquiryUrl()} target="_blank" rel="noreferrer" className="btn-whatsapp-solid">
                    <MessageCircle size={16} />
                    <span>Написать в WhatsApp</span>
                  </a>
                </div>
              </div>

              <UralskShopMap />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <AinushaLogo compact />
          <p>
            {SHOP_INFO.legalSeller} · {SHOP_INFO.address}
          </p>
          <a href={SHOP_INFO.links.instagram} target="_blank" rel="noreferrer" className="footer-ig">
            <Instagram size={16} />
            <span>{SHOP_INFO.handle}</span>
          </a>
        </div>
      </footer>

      {active3dDish && (
        <CookingTheater
          dish={active3dDish}
          initialStage={initial3dStage}
          reducedMotion={reducedMotion}
          onClose={() => setActive3dDish(null)}
          onFindShop={() => scrollToSection('visit')}
        />
      )}
    </div>
  );
};
