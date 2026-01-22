export const BlockTypeEnum = {
  Container: 'container',
  Widget: 'widget',
  CustomWidget: 'customWidget',
} as const;

export type BlockTypeEnum = (typeof BlockTypeEnum)[keyof typeof BlockTypeEnum];

export const WidgetTypeEnum = {
  Empty: 'empty',
} as const;

export type WidgetTypeEnum = (typeof WidgetTypeEnum)[keyof typeof WidgetTypeEnum];
