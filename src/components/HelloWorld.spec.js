import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HelloWorld from './HelloWorld.vue'

describe('HelloWorld.vue', () => {
  it('renders the message passed via props', () => {
    // Arrange: Define a test message
    const message = 'Hello from Vitest!';

    // Act: Mount the component with the message prop
    const wrapper = mount(HelloWorld, {
      props: {
        msg: message,
      },
    });

    // Assert: Check if the component's text content includes the message
    expect(wrapper.text()).toContain(message);
  });
});
