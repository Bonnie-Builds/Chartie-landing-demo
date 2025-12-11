import { Container } from '../components/ui/Container';
import { SectionReveal } from '../components/ui/SectionReveal';

export function Comparison() {
  const features = [
    { name: "Multi-Sheet Context", charty: true, wrapper: false, excel: false },
    { name: "Real-Time Sync", charty: true, wrapper: false, excel: false },
    { name: "Data Privacy", charty: "Enterprise", wrapper: "Varies", excel: "Yes" },
    { name: "Natural Language", charty: true, wrapper: true, excel: false },
    { name: "Auto-Visualization", charty: true, wrapper: "Basic", excel: false },
  ];

  return (
    <section className="py-24">
      <Container>
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Charty?</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 text-muted-foreground font-medium border-b border-border">Feature</th>
                  <th className="p-4 text-center font-bold text-white bg-accent/10 border-t border-x border-accent/20 rounded-t-xl w-1/4">Charty</th>
                  <th className="p-4 text-center text-muted-foreground font-medium border-b border-border w-1/4">Standard AI Wrappers</th>
                  <th className="p-4 text-center text-muted-foreground font-medium border-b border-border w-1/4">Manual Excel</th>
                </tr>
              </thead>
              <tbody>
                {features.map((row, i) => (
                  <tr key={i}>
                    <td className="p-4 border-b border-border font-medium">{row.name}</td>
                    <td className="p-4 text-center border-x border-accent/20 bg-accent/5">
                      {row.charty === true ? '✅' : row.charty}
                    </td>
                    <td className="p-4 text-center border-b border-border text-muted-foreground">
                      {row.wrapper === false ? '❌' : row.wrapper === true ? '✅' : row.wrapper}
                    </td>
                    <td className="p-4 text-center border-b border-border text-muted-foreground">
                      {row.excel === false ? '❌' : row.excel === true ? '✅' : row.excel}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="p-4 border-b border-border"></td>
                  <td className="p-4 border-x border-b border-accent/20 bg-accent/5 rounded-b-xl"></td>
                  <td className="p-4 border-b border-border"></td>
                  <td className="p-4 border-b border-border"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
