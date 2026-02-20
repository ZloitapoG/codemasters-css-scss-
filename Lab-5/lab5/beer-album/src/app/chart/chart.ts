import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, Input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
declare const am5: any;
declare const am5xy: any;
declare const am5themes_Animated: any;

@Component({
  selector: 'app-chart',
  imports: [],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class Chart implements OnInit, OnDestroy {
  @Input() priceHistory: Array<{ date: string, value: number }> = [];

  private root: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.createChart();
      }, 100);
    }
  }

  private createChart() {
    try {
      this.root = am5.Root.new("chartdiv");

      const myTheme = am5.Theme.new(this.root);
      myTheme.rule("AxisLabel", ["minor"]).setAll({ dy: 1 });
      myTheme.rule("Grid", ["minor"]).setAll({ strokeOpacity: 0.08 });

      this.root.setThemes([
        am5themes_Animated.new(this.root),
        myTheme
      ]);

      const chart = this.root.container.children.push(am5xy.XYChart.new(this.root, {
        panX: false,
        panY: false,
        wheelX: "panX",
        wheelY: "zoomX",
        paddingLeft: 0,
        paddingRight: 0,
        layout: this.root.verticalLayout
      }));

      const cursor = chart.set("cursor", am5xy.XYCursor.new(this.root, {
        behavior: "zoomX"
      }));
      cursor.lineY.set("visible", false);

      const formattedData = this.priceHistory.map(item => {
        const [day, month, year] = item.date.split('.');

        const date = new Date(parseInt(year), parseInt(month) - 1, 1);
        return {
          date: date.getTime(),
          value: item.value
        };
      });

      const xAxis = chart.xAxes.push(am5xy.DateAxis.new(this.root, {
        maxDeviation: 0,
        baseInterval: {
          timeUnit: "month",
          count: 1
        },
        renderer: am5xy.AxisRendererX.new(this.root, {
          minorGridEnabled: true,
          minGridDistance: 60,
          minorLabelsEnabled: true,
          cellStartLocation: 0.1,
          cellEndLocation: 0.9
        }),
        tooltip: am5.Tooltip.new(this.root, {})
      }));


      xAxis.get("renderer").labels.template.setAll({
        text: "{value.formatDate('MMM yyyy')}"
      });

      const yAxis = chart.yAxes.push(am5xy.ValueAxis.new(this.root, {
        renderer: am5xy.AxisRendererY.new(this.root, {
          minGridDistance: 30
        }),
        numberFormat: "#,##0.00 ₽"
      }));

      const series = chart.series.push(am5xy.LineSeries.new(this.root, {
        name: "Цена",
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: "value",
        valueXField: "date",
        tooltip: am5.Tooltip.new(this.root, {
          labelText: "{valueY}₽"
        }),
        stroke: am5.color(0x4CAF50),
        fill: am5.color(0x4CAF50)
      }));

      series.strokes.template.setAll({
        strokeWidth: 3
      });

      series.bullets.push(() => {
        const bulletCircle = am5.Circle.new(this.root, {
          radius: 5,
          fill: series.get("fill")
        });
        return am5.Bullet.new(this.root, {
          sprite: bulletCircle
        });
      });

      chart.set("scrollbarX", am5.Scrollbar.new(this.root, {
        orientation: "horizontal"
      }));

      series.data.setAll(formattedData);

      series.appear(1000);
      chart.appear(1000, 100);

    } catch (error) {
      console.error('Error creating chart:', error);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId) && this.root) {
      this.root.dispose();
    }
  }
}