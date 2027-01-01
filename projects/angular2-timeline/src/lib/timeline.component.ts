import {Component, Input, OnInit, ViewEncapsulation} from '@angular/core';

@Component({
  selector: 'timeline',
  template: `
<!--     Author: Keshav Lingala-->
<!--     Github: https:github.com/keshavlingala-->
<!--     ( https://keshavlingala.github.io )-->
    <ng-content></ng-content>
  `,
  styleUrls: ['./timeline.component.scss'],
  host: {
    '[class.timeline-horizontal]': 'orientation === "horizontal"'
  },
  encapsulation: ViewEncapsulation.None
})
export class TimelineComponent implements OnInit {

  /**
   * The orientation of the timeline.
   * - `vertical` (default): items are stacked along a vertical center line.
   * - `horizontal`: items flow along a horizontal center line.
   */
  @Input() orientation: 'vertical' | 'horizontal' = 'vertical';

  constructor() {
  }

  ngOnInit(): void {
  }

}
