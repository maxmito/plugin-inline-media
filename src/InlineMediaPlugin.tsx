import React from 'react';
import * as Flex from '@twilio/flex-ui';
import { FlexPlugin } from '@twilio/flex-plugin';
import InlineImage from './components/InlineImage';

export default class InlineMediaPlugin extends FlexPlugin {
  constructor() {
    super('InlineMediaPlugin');
  }

  async init(flex: typeof Flex, _manager: Flex.Manager): Promise<void> {
    flex.MessageBubble.Content.add(
      <InlineImage key="inline-image-preview" />,
      { sortOrder: 1 }
    );
  }
}
