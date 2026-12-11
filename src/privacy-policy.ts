export function openUsagePolicyDialog(returnFocus: HTMLElement | null = null) {
  const policyDialog = document.createElement('dialog')
  policyDialog.className = 'privacy-policy-dialog'
  policyDialog.setAttribute('aria-labelledby', 'privacy-policy-title')
  policyDialog.dir = 'rtl'
  policyDialog.innerHTML = `
    <button class="modal-close privacy-policy-close" type="button" aria-label="إغلاق">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
    <h2 id="privacy-policy-title">سياسة الخصوصية وشروط الاستخدام</h2>
    <div class="privacy-policy-content">
      <p>باستخدامك لتطبيق «أعمال»، فإنك توافق على الشروط الواردة في هذه السياسة. يرجى عدم استخدام التطبيق إذا كنت لا توافق عليها.</p>

      <section>
        <h3>البيانات التي يحفظها التطبيق</h3>
        <p>يحفظ التطبيق معلومات الحساب والبيانات التي تدخلها طوعاً، مثل الاسم ورقم الهاتف والعملاء والخدمات والفواتير والمدفوعات والإعدادات.</p>
      </section>

      <section>
        <h3>استخدام البيانات وحمايتها</h3>
        <ul>
          <li>تُستخدم البيانات لتشغيل التطبيق وعرضها وإدارتها داخل حسابك فقط.</li>
          <li>لا يطلع أي مستخدم على بيانات حساب آخر دون تفويض مصرح به.</li>
          <li>يحافظ التطبيق على بياناتك باستخدام خدمات المصادقة وقواعد الحماية المعتمدة.</li>
        </ul>
      </section>

      <section>
        <h3>معلومات تسجيل الدخول والجهاز</h3>
        <ul>
          <li>لا يحصل التطبيق على كلمة مرورك ولا يعرضها لصاحب النظام.</li>
          <li>أنت مسؤول عن الحفاظ على سرية حسابك وعدم مشاركته مع الغير.</li>
          <li>لا يطلب التطبيق صوراً أو جهات اتصال أو رسائل أو بيانات أخرى من الجهاز إلا عند الضرورة ولاستخدام واضح.</li>
        </ul>
      </section>

      <section>
        <h3>قواعد الاستخدام</h3>
        <ul>
          <li>يجب استخدام التطبيق لأغراض مشروعة وفق الأنظمة المعمول بها.</li>
          <li>يحظر محاولة الوصول إلى حسابات أو بيانات غير تخصك.</li>
          <li>يحظر إساءة استخدام التطبيق أو تعطيله أو محاولة تجاوز أنظمة الحماية.</li>
          <li>أنت مسؤول عن صحة البيانات التي تدخلها وعن مشروعية استخدامها ومشاركتها.</li>
        </ul>
      </section>

      <section>
        <h3>النسخ الاحتياطي والملكية</h3>
        <p>يمكنك تصدير النسخ الاحتياطية من إعدادات حسابك. عليك حماية النسخ التي تحتوي على بياناتك ومنع الوصول إليها من أشخاص غير مخولين.</p>
        <p>التصميم والبرمجيات والهوية والوظائف الخاصة بالتطبيق ملك لأصحابها ولا يجوز نسخها أو إعادة بيعها أو استخدامها تجارياً دون إذن مسبق.</p>
      </section>

      <section>
        <h3>المسؤولية والتعديلات</h3>
        <p>يجوز لتطبيق «أعمال» تعديل هذه السياسة عند تطوير الخدمات أو تغير المتطلبات الفنية والنظامية، وسيظهر تاريخ آخر تحديث داخل النافذة.</p>
        <p>قد يوقف التطبيق حساباً يخالف هذه الشروط أو يستخدمه بصورة تؤثر في الأمان أو القوانين المعمول بها.</p>
      </section>

      <p class="privacy-policy-updated">آخر تحديث: 11 ديسمبر 2026</p>
    </div>
  `

  const closePolicy = () => policyDialog.close()
  policyDialog.querySelector('.privacy-policy-close')!.addEventListener('click', closePolicy)
  policyDialog.addEventListener('click', (event) => {
    if (event.target !== policyDialog) return
    const bounds = policyDialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      closePolicy()
    }
  })
  policyDialog.addEventListener('close', () => {
    policyDialog.remove()
    if (returnFocus?.isConnected) returnFocus.focus()
  }, { once: true })
  document.body.append(policyDialog)
  policyDialog.showModal()
  policyDialog.querySelector<HTMLButtonElement>('.privacy-policy-close')!.focus()
}
