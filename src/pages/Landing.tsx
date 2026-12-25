      <section className="bg-surface border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-bold text-maroon sm:text-sm">
            <GraduationCap className="h-4 w-4" />
            مبادرة طلابية — Zaid Alhassis (طالب في جامعة مؤتة)
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-black leading-snug text-ink sm:text-5xl sm:leading-tight">
            امتحانات المستوى — <span className="text-maroon">جامعة مؤتة</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-8 text-muted sm:text-lg">
            قِف على مستواك الأكاديمي قبل بداية الفصل الدراسي. امتحانات قصيرة ودقيقة في اللغة
            العربية والإنجليزية والمهارات الحاسوبية، مع نتائج فورية وتعليمات واضحة.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenExam(exams[0] ?? null)}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-extrabold text-ink shadow-card transition-all duration-200 hover:bg-gold-dark hover:shadow-lift sm:text-base"
            >
              ابدأ الامتحان الآن
              <ArrowLeft className="h-4 w-4" />
            </button>
            <a
              href="#exams"
              className="inline-flex items-center gap-2 rounded-full border border-maroon px-7 py-3 text-sm font-extrabold text-maroon transition-colors duration-200 hover:bg-maroon hover:text-white sm:text-base"
            >
              تعرّف على الامتحانات
            </a>
          </div>
        </div>
      </section>
