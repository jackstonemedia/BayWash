sed -i '/{([^)]*CTA[^)]*)}/,/<\/div>/c\
        {/* CTA */}\
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">\
            <Button \
                variant="primary"\
                icon\
                className="w-full flex-1 rounded-md px-6 py-3 text-base justify-center"\
            >\
                Start your free quote\
            </Button>\
            <Button \
                variant="outline" \
                className="w-full flex-1 rounded-md px-6 py-3 text-base justify-center !text-white !border-white hover:!bg-white hover:!text-slate-900"\
            >\
                View our portfolio\
            </Button>\
        </div>' components/Sections/ValuePropPrimary.tsx
