![SignalShell — Interactive terminal portfolio by Trueaminm](docs/images/banner.png)

# SignalShell — Interactive Terminal Portfolio

[توضیحات فارسی](#persian)

SignalShell turns a personal résumé into a bilingual terminal. Type `whoami` to read the introduction, run `skills` to explore technical skills, or click a command to see its output. The interface switches between English and right-to-left Persian.

## Gallery

Select an illustration to enlarge it.

| Matrix · English interface | Dracula · Persian interface |
| --- | --- |
| [![English terminal and live waveform](docs/images/matrix.png)](docs/images/matrix.png) | [![Persian right-to-left interface](docs/images/persian.png)](docs/images/persian.png) |
| **Amber · Command guide** | **Cyan · Technical skills** |
| [![Built-in command reference](docs/images/amber.png)](docs/images/amber.png) | [![Technical skills displayed as tags](docs/images/cyan.png)](docs/images/cyan.png) |

## Quick start

Extract the archive and open `index.html` in a browser. Keep `app.js`, `style.css` and the `fonts/` folder beside it. The interface runs offline with HTML, CSS and JavaScript. External links need an internet connection.

Try typing `fea` and pressing **Tab**, then **Enter**. Use **↑** and **↓** to recall commands, or **Esc** to clear the input. The prompt accepts built-in commands only. It cannot run commands on your computer.

## Commands

| Command | Action |
| --- | --- |
| `whoami` · `skills` | Read the introduction or show technical skills. |
| `features` · `help` | Explore SignalShell or see the command guide. |
| `wave` | Pause or resume the waveform. |
| `theme` · `lang` | Cycle through four themes or switch languages. |
| `print` | Open the browser’s print dialog to print or save a PDF. |
| `github` · `clear` | Show the profile link or clear the output. |

The canvas draws a reference wave and a noisy version of the same signal. Pause the animation to compare the two traces. If your device requests reduced motion, the chart starts paused.

## Customization and testing

Edit the introduction, skills and feature cards in `app.js`. Profile links are in `index.html` and `app.js`. Theme colors are defined in `style.css`. The bundled Vazir font is documented in `fonts/LICENSE.txt`.

Run `node tests/smoke.cjs` from the project directory to check command handling, keyboard navigation, language switching and the print view in a simulated browser environment.

---

<a name="persian"></a>
<div dir="rtl" lang="fa">
<h2>سیگنال‌شِل | رزومهٔ تعاملی با ظاهر ترمینال</h2>
<p>سیگنال‌شِل یک رزومهٔ دوزبانه است که می‌توانی با تایپ فرمان یا کلیک روی دکمه‌ها بخش‌های مختلفش را ببینی. برای خواندن معرفی، <code>whoami</code> را اجرا کن و برای دیدن مهارت‌های فنی، <code>skills</code> را بزن. با فرمان <code>lang</code> زبان و جهت صفحه عوض می‌شود.</p>

<h3>اجرای سریع</h3>
<p>فایل فشرده را استخراج کن و <code>index.html</code> را در مرورگر باز کن. فایل‌های <code>app.js</code> و <code>style.css</code> و پوشهٔ <code dir="ltr">fonts/</code> را کنار آن نگه دار. برنامه آفلاین اجرا می‌شود و فقط برای باز کردن لینک‌های خارجی به اینترنت نیاز داری.</p>
<p>برای شروع، <code>fea</code> را تایپ کن و کلیدهای <kbd>Tab</kbd> و سپس <kbd>Enter</kbd> را بزن. با کلیدهای بالا و پایین به فرمان‌های قبلی برگرد و با <kbd>Esc</kbd> ورودی را پاک کن. این ترمینال فقط فرمان‌های داخلی برنامه را می‌شناسد و به خط فرمان سیستم‌عامل دسترسی ندارد.</p>

<h3>فرمان‌ها</h3>
<ul>
<li><code>whoami</code> و <code>skills</code> برای نمایش معرفی و مهارت‌های فنی</li>
<li><code>features</code> و <code>help</code> برای آشنایی با امکانات سیگنال‌شِل و راهنمای فرمان‌ها</li>
<li><code>wave</code> برای توقف و پخش نمودار سیگنال</li>
<li><code>theme</code> و <code>lang</code> برای جابه‌جایی بین چهار تم و تغییر زبان</li>
<li><code>print</code> برای چاپ رزومه یا ذخیرهٔ آن به شکل PDF از طریق مرورگر</li>
<li><code>github</code> و <code>clear</code> برای نمایش لینک پروفایل و پاک کردن خروجی</li>
</ul>
<p>نمودار یک موج مرجع را کنار نسخهٔ نویزی همان سیگنال نشان می‌دهد. برای مقایسهٔ دو موج در یک لحظه، پخش را متوقف کن. اگر تنظیم کاهش حرکت روی دستگاهت فعال باشد، نمودار در ابتدا ثابت است.</p>

<h3>شخصی‌سازی و آزمون</h3>
<p>متن معرفی، مهارت‌ها و کارت‌های امکانات را در <code>app.js</code> ویرایش کن. لینک‌های پروفایل در <code>index.html</code> و <code>app.js</code> و رنگ‌های رابط در <code>style.css</code> قرار دارند. فونت وزیر همراه برنامه است و مجوز آن در <code dir="ltr">fonts/LICENSE.txt</code> قرار دارد.</p>
<p>برای آزمون فرمان‌ها، میانبرها، تغییر زبان و چاپ در محیط شبیه‌سازی‌شده، دستور <code dir="ltr">node tests/smoke.cjs</code> را با Node.js در پوشهٔ اصلی اجرا کن.</p>
</div>
