import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Phone, Printer, Rocket, Shield, Sparkles } from "lucide-react";

// ---- CONFIG ----
const PHONE_DISPLAY = "+7 (915) 845-98-94";
const PHONE_TEL = "+79158459894"; // for tel: and WhatsApp
const BRAND = "PECHATNIK";

const price = {
  application: [
    { range: "1–20", price: 50 },
    { range: "21–50", price: 40 },
    { range: "51–100", price: 30 },
    { range: "101–250", price: 25 },
    { range: "251–500", price: 20 },
    { range: "от 1000", price: 10 },
  ],
  printing: [
    { range: "1–10 м", price: 600 },
    { range: "15–25 м", price: 500 },
    { range: "30–50 м", price: 400 },
    { range: "от 50 м", price: 350 },
  ],
};

function tieredCalc(count, tiers) {
  // tiers: [{limit, price}] sorted ascending by limit, last is Infinity
  let remaining = count;
  let total = 0;
  for (const t of tiers) {
    const take = Math.min(remaining, t.limit);
    if (take <= 0) break;
    total += take * t.price;
    remaining -= take;
  }
  return total;
}

export default function DTFSite() {
  const [service, setService] = useState("application"); // application | printing
  const [qty, setQty] = useState(50);

  const calc = useMemo(() => {
    if (service === "application") {
      // piece-based; convert tiers
      const tiers = [
        { limit: 20, price: 50 },
        { limit: 30, price: 40 },
        { limit: 50, price: 30 },
        { limit: 150, price: 25 },
        { limit: 250, price: 20 },
        { limit: Number.POSITIVE_INFINITY, price: 10 },
      ];
      const total = tieredCalc(qty, tiers);
      return { label: "Нанесение", unit: "шт.", total };
    }
    // printing by meter (flat price by tier based on total length)
    const meters = qty; // here qty is meters
    let perMeter = 600;
    if (meters >= 50) perMeter = 350;
    else if (meters >= 30) perMeter = 400;
    else if (meters >= 15) perMeter = 500;
    const total = meters * perMeter;
    return { label: "Печать (ширина до 31 см)", unit: "м", total, perMeter };
  }, [service, qty]);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-neutral-900 text-white"><Printer className="w-5 h-5"/></div>
            <span className="font-black tracking-wider text-xl">{BRAND}</span>
          </div>
          <div className="flex items-center gap-2">
            <a href={`tel:${PHONE_TEL}`} className="hidden sm:flex items-center gap-2 text-sm font-medium hover:opacity-80"><Phone className="w-4 h-4"/>{PHONE_DISPLAY}</a>
            <a href={`https://wa.me/${PHONE_TEL.replace('+','')}`} target="_blank" className="inline-flex"><Button>Написать в WhatsApp</Button></a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-white to-neutral-200"/>
        <div className="relative max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight">DTF‑печать и нанесение в Иваново</h1>
            <p className="mt-4 text-neutral-600 text-lg">Чёткие цвета, стойкость к стирке и быстрые сроки. Печатаем до 31 см по ширине, бережно наносим на ваши изделия.</p>
            <div className="mt-6 flex gap-3">
              <a href="#price"><Button size="lg" className="rounded-2xl">Прайс</Button></a>
              <a href={`https://wa.me/${PHONE_TEL.replace('+','')}`} target="_blank"><Button variant="outline" size="lg" className="rounded-2xl">Заказать</Button></a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-2"><Shield className="w-4 h-4"/>Стойкие принты</span>
              <span className="inline-flex items-center gap-2"><Rocket className="w-4 h-4"/>Срочные заказы</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="w-4 h-4"/>Проверка макетов</span>
            </div>
          </div>
          <div className="md:pl-12">
            <Card className="rounded-2xl shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Быстрый расчёт</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-neutral-600">Услуга</label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger className="w-full mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="application">Нанесение (за штуку)</SelectItem>
                      <SelectItem value="printing">Печать (за метр)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-neutral-600">Количество ({service === 'application' ? 'шт.' : 'м'})</label>
                  <Input type="number" min={1} value={qty} onChange={(e)=>setQty(Math.max(1, Number(e.target.value)))} className="mt-1"/>
                </div>
                <div className="p-4 rounded-xl bg-neutral-50 border flex items-center justify-between">
                  <div>
                    <div className="text-sm text-neutral-500">Итого</div>
                    <div className="text-2xl font-extrabold">{calc.total.toLocaleString('ru-RU')} ₽</div>
                  </div>
                  <a href={`https://wa.me/${PHONE_TEL.replace('+','')}?text=${encodeURIComponent('Здравствуйте! Хочу оформить заказ на ' + (service==='application' ? qty+ ' шт. нанесения' : qty+' м печати') + '. Сколько по времени и когда можно забрать?')}`} target="_blank">
                    <Button className="rounded-xl">Оформить</Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {[
          { title: "Качество", text: "Плотная заливка белым, яркие цвета и чистые контуры на любых тканях." },
          { title: "Сроки", text: "Часто печатаем и наносим в день обращения — по согласованию." },
          { title: "Поддержка", text: "Поможем подготовить макет и подобрать оптимальный способ печати." },
        ].map((b) => (
          <Card key={b.title} className="rounded-2xl">
            <CardHeader className="pb-2"><CardTitle className="text-lg flex items-center gap-2"><CheckCircle2 className="w-5 h-5"/>{b.title}</CardTitle></CardHeader>
            <CardContent className="text-neutral-600">{b.text}</CardContent>
          </Card>
        ))}
      </section>

      {/* PRICE */}
      <section id="price" className="bg-white border-y">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-black mb-8">Прайс</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="rounded-2xl">
              <CardHeader className="pb-3">
                <CardTitle>Нанесение</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full text-sm">
                  <tbody>
                    {price.application.map((row) => (
                      <tr key={row.range} className="border-b last:border-0">
                        <td className="py-3">{row.range}</td>
                        <td className="py-3 text-right font-semibold">{row.price} ₽</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardHeader className="pb-3">
                <CardTitle>Печать (ширина до 31 см)</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full text-sm">
                  <tbody>
                    {price.printing.map((row) => (
                      <tr key={row.range} className="border-b last:border-0">
                        <td className="py-3">{row.range}</td>
                        <td className="py-3 text-right font-semibold">{row.price} ₽/м</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
          <p className="text-neutral-500 text-sm mt-4">Индивидуальные объёмы и корпоративные условия — по запросу.</p>
        </div>
      </section>

      {/* CONTACTS */}
      <section id="contacts" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-black">Связаться</h3>
            <p className="text-neutral-600 mt-2">Напишите в мессенджер или звоните — ответим быстро.</p>
            <div className="mt-6 flex gap-3">
              <a href={`tel:${PHONE_TEL}`}><Button className="rounded-2xl" variant="outline"><Phone className="w-4 h-4 mr-2"/>Позвонить</Button></a>
              <a href={`https://wa.me/${PHONE_TEL.replace('+','')}`} target="_blank"><Button className="rounded-2xl">WhatsApp</Button></a>
            </div>
          </div>
          <Card className="rounded-2xl">
            <CardHeader className="pb-2"><CardTitle>Заявка</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Имя"/>
              <Input placeholder="Контакт (телефон/почта)"/>
              <Input placeholder="Кратко о заказе"/>
              <Button className="w-full rounded-xl">Отправить</Button>
              <p className="text-xs text-neutral-500">Кнопка демонстрационная. Для реальной отправки подключим Telegram/почту по вашему выбору.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-neutral-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} {BRAND}. DTF‑печать и нанесение.</span>
          <span>Тел.: {PHONE_DISPLAY}</span>
        </div>
      </footer>
    </div>
  );
}
