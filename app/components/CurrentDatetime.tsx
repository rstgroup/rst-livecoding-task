"use client";

import { Typography } from "antd";
import dayjs from "dayjs";
import { DATE_TIME_FORMAT } from "../../utils/lib/constants";

export function CurrentDatetime() {
  return (
    <Typography.Text>
      Current date is: {dayjs().format(DATE_TIME_FORMAT)}
    </Typography.Text>
  );
}
