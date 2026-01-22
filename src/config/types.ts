import type { BlockTypeEnum, WidgetTypeEnum } from './enums';

export interface BlockInterface {
  uuid: string;
  type: BlockTypeEnum;
  widget?: WidgetTypeEnum;
  content?: BlockInterface[];
}
