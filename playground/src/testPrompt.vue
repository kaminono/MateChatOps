<template>
  <Prompt
    class="p10"
    :title="prompts.title"
    :color="prompts.color"
    :icon="prompts.icon"
    :list="prompts.list"
    :direction="ListDirection.Horizontal"
    @itemClick="onItemClick($event)"
  ></Prompt>
  <Prompt
    class="p10"
    :title="prompts.title"
    :color="prompts.color"
    :icon="prompts.icon"
    :list="prompts.list"
    :direction="ListDirection.Vertical"
    @itemClick="onItemClick($event)"
  ></Prompt>
  <Prompt
    class="p10"
    :title="promptsSub.title"
    :color="promptsSub.color"
    :icon="promptsSub.icon"
    :list="promptsSub.list"
    :direction="ListDirection.Horizontal"
    @itemClick="onItemClick($event)"
  ></Prompt>
  <Prompt class="p10" :list="listText" :direction="ListDirection.Horizontal" @itemClick="onItemClick($event)"></Prompt>
  <Prompt class="p10" :list="listIcon" :direction="ListDirection.Horizontal" @itemClick="onItemClick($event)"></Prompt>
  <Prompt class="p10" :list="listDesc" :direction="ListDirection.Horizontal" @itemClick="onItemClick($event)"></Prompt>
</template>

<script setup lang="ts">
import Prompt from '@matechat/core/Prompt/Prompt.vue';
import { ListDirection } from '@matechat/core/List';

const prompts = {
  title: 'Inspirational Sparks and Marvelous Tips',
  icon: 'like',
  color: 'rgb(24, 144, 255)',
  direction: 'horizontal',
  list: [
    {
      value: '1',
      label: 'Ignite Your Creativity',
      iconConfig: {
        name: 'icon-info-o',
        color: 'rgb(255, 215, 0)',
      },
      desc: 'Got any sparks for a new project?',
    },
    {
      value: '2',
      label: 'Uncover Background Info',
      iconConfig: {
        name: 'icon-star',
        color: 'rgb(255, 215, 0)',
      },
      desc: 'Help me understand the background of this topic.',
    },
  ],
};

const promptsSub = {
  title: 'Inspirational Sparks and Marvelous Tips',
  icon: 'like',
  color: 'rgb(24, 144, 255)',
  direction: 'horizontal',
  list: [
    {
      value: '1',
      label: 'Ignite Your Creativity',
      iconConfig: {
        name: 'icon-info-o',
        color: 'rgb(255, 215, 0)',
      },
      subList: [
        {
          value: '1',
          label: 'Ignite Your Creativity',
          iconConfig: {
            name: 'icon-info-o',
            color: 'rgb(255, 215, 0)',
          },
          desc: 'Got any sparks for a new project?',
        },
        {
          value: '2',
          label: 'Uncover Background Info',
          iconConfig: {
            name: 'icon-star',
            color: 'rgb(255, 215, 0)',
          },
          desc: 'Help me understand the background of this topic.',
        },
      ],
    },
    {
      value: '2',
      label: 'Uncover Background Info',
      iconConfig: {
        name: 'icon-star',
        color: 'rgb(255, 215, 0)',
      },
      subList: [
        {
          value: '1',
          label: 'Ignite Your Creativity',
          iconConfig: {
            name: 'icon-info-o',
            color: 'rgb(255, 215, 0)',
          },
          desc: 'Got any sparks for a new project?',
        },
        {
          value: '2',
          label: 'Uncover Background Info',
          iconConfig: {
            name: 'icon-star',
            color: 'rgb(255, 0)',
          },
          desc: 'Help me understand the background of this topic.',
        },
      ],
    },
  ],
};

const listText = [
  {
    value: '1',
    label: 'Ignite Your Creativity',
  },
  {
    value: '2',
    label: 'Ignite Your XXX',
  },
];

const listIcon = [
  {
    value: '1',
    label: 'Option 1',
    iconConfig: {
      name: 'icon-info-o',
      color: 'rgb(255, 215, 0)',
    },
  },
  {
    value: '2',
    label: 'Option 2',
    iconConfig: {
      name: 'icon-star',
      color: 'rgb(255, 215, 0)',
    },
  },
];

const listDesc = [
  {
    value: '1',
    label: 'Desc 1',
    desc: 'icon-info-o',
  },
  {
    value: '2',
    label: 'Desc 2',
    desc: 'icon-star',
  },
];

function onItemClick(item: any) {
  console.log(item);
}
</script>

<style scoped lang="scss">
@import 'devui-theme/styles-var/devui-var.scss';

.p10 {
  padding: 10px;
}
</style>
